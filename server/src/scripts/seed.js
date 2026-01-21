// src/scripts/seed.js

const dotenv = require('dotenv');
dotenv.config();

const mongoose = require('mongoose');
const connectDB = require('../config/db').connectDB;
const { dropCollectionsIfExist } = require('../utils/dbHelpers');
const seedData = require('./seedData');

const User = require('../models/User');
const Property = require('../models/Property');
const Booking = require('../models/Booking');
const Favorite = require('../models/Favorite');
const Message = require('../models/Message');
const Blog = require('../models/Blog');
const Package = require('../models/Package');

async function seed() {
  try {
    if (!process.env.MONGO_URI) {
      console.error(
        'MONGO_URI not set in environment. Copy .env.example to .env and set MONGO_URI.'
      );
      process.exit(1);
    }

    await connectDB();

    // Drop all relevant collections to start fresh
    await dropCollectionsIfExist([
      'users',
      'properties',
      'bookings',
      'favorites',
      'messages',
      'blogs',
      'packages'
    ]);

    // =============== USERS ===============
    console.log('Creating users...');
    const createdUsers = [];
    for (const u of seedData.users) {
      const user = new User({
        name: u.name,
        email: u.email,
        password: u.password,
        role: u.role
      });
      await user.save();
      createdUsers.push(user);
      console.log(`Created user ${user.email} (${user.role})`);
    }

    const alice = createdUsers.find(x => x.email === 'alice@example.com');
    const bob = createdUsers.find(x => x.email === 'bob@example.com');
    const manager = createdUsers.find(x => x.role === 'manager');
    const admin = createdUsers.find(x => x.role === 'admin');

    // =============== PACKAGES ===============
    console.log('Creating packages...');
    // Remove any _id from seedData.packages so MongoDB generates fresh ones
    const packagesToInsert = seedData.packages.map(pkg => {
      const { _id, ...rest } = pkg; // strip _id if present
      return rest;
    });

    const createdPackages = await Package.insertMany(packagesToInsert);
    const basicPackage = createdPackages.find(p => p.name === 'Basic');
    const premiumPackage = createdPackages.find(p => p.name === 'Premium');

    console.log(`Created ${createdPackages.length} fresh packages`);

    // =============== PROPERTIES ===============
    console.log('Creating properties...');
    const createdProps = [];

    for (let i = 0; i < seedData.properties.length; i++) {
      const p = seedData.properties[i];

      // Alternate owners (Alice and Manager)
      const owner = i % 2 === 0 ? alice : manager;

      // Determine which package to use based on the snapshot name in seed data
      const isPremium = p.packageSnapshot.name === 'Premium';
      const pkg = isPremium ? premiumPackage : basicPackage;

      if (!pkg) {
        console.warn(`Package not found for property ${p.title}, skipping...`);
        continue;
      }

      const prop = new Property({
        ...p,
        builder: p.builder,
        status: 'published',
        // Override packageSnapshot with real package data and fresh _id
        packageSnapshot: {
          packageId: pkg._id,
          remindersSent: p.packageSnapshot.remindersSent || {},s
          name: pkg.name,
          visibility: pkg.visibility,
          permissions: pkg.permissions,
          limits: pkg.limits,
          expiresAt: p.packageSnapshot.expiresAt // preserve the expiresAt from seed
        }
      });

      await prop.save();
      createdProps.push(prop);
      console.log(`Created property "${prop.title}" (owner: ${owner.email}, package: ${pkg.name})`);
    }

    // =============== BOOKINGS ===============
    console.log('Creating bookings...');
    if (seedData.bookings && seedData.bookings.length > 0 && createdProps.length > 0) {
      for (const b of seedData.bookings) {
        const user = createdUsers.find(u => u.email === b.userEmail);
        const property = createdProps.find(p => p.slug === b.propertySlug);

        if (user && property) {
          const booking = new Booking({
            property: property._id,
            user: user._id,
            preferredDate: b.preferredDate,
            preferredTime: b.preferredTime,
            status: b.status || 'pending',
            adminProposedDate: b.adminProposedDate,
            adminProposedTime: b.adminProposedTime,
            respondedAt: b.respondedAt
          });
          await booking.save();
          console.log(`Created booking for ${user.email} on property ${property.title}`);
        } else {
          console.warn(`Skipping booking: user or property not found for ${b.userEmail}/${b.propertySlug}`);
        }
      }
    }

    // =============== FAVORITES ===============
    console.log('Creating favorites...');
    if (seedData.favorites && seedData.favorites.length > 0) {
      for (const f of seedData.favorites) {
        const user = createdUsers.find(u => u.email === f.userEmail);
        const property = createdProps.find(p => p.slug === f.propertySlug);

        if (user && property) {
          const favorite = new Favorite({
            user: user._id,
            property: property._id
          });
          await favorite.save();
          console.log(`${user.email} favorited ${property.title}`);
        }
      }
    }

    // =============== MESSAGES ===============
    console.log('Creating messages...');
    if (seedData.messages && seedData.messages.length > 0) {
      for (const m of seedData.messages) {
        let fromUser, toUser;

        if (m.fromEmail) {
          fromUser = createdUsers.find(u => u.email === m.fromEmail);
        } else if (m.fromRole) {
          fromUser = createdUsers.find(u => u.role === m.fromRole);
        }

        if (m.toEmail) {
          toUser = createdUsers.find(u => u.email === m.toEmail);
        } else if (m.toRole) {
          toUser = createdUsers.find(u => u.role === m.toRole);
        }

        const property = createdProps.find(p => m.bookingRef && p.slug.includes(m.bookingRef.split('|')[0]));

        if (fromUser && toUser) {
          const message = new Message({
            from: fromUser._id,
            to: toUser._id,
            property: property?._id,
            content: m.content
          });
          await message.save();
          console.log(`Message from ${fromUser.email} to ${toUser.email}`);
        }
      }
    }

    // =============== BLOGS ===============
    console.log('Creating blogs...');
    if (Array.isArray(seedData.blogs) && seedData.blogs.length > 0) {
      for (const b of seedData.blogs) {
        const blog = new Blog({
          ...b,
          author: admin?._id || createdUsers[0]._id // assign to admin or first user
        });
        await blog.save();
        console.log(`Created blog "${blog.title}"`);
      }
    }

    console.log('\n🌱 Seeding completed successfully!');
    console.log('All data is fresh with new package IDs and correct permissions.');
    console.log('You can now start the server with: npm run dev');

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  }
}

seed();