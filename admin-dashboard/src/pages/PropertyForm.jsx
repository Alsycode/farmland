import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import propertyService from '../services/propertyService';
import ImagePreviewList from '../components/ImagePreviewList';

export default function PropertyForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  /* ================= CORE ================= */

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [area, setArea] = useState('');
  const [unit, setUnit] = useState('acre');
  const [address, setAddress] = useState('');
  const [status, setStatus] = useState('draft');
  const [tags, setTags] = useState('');
  const [amenities, setAmenities] = useState('');

  /* ================= SEO ================= */

  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');

  /* ================= EXTRA ================= */

  const [highlights, setHighlights] = useState('');
  const [idealFor, setIdealFor] = useState('');

  const [landType, setLandType] = useState('');
  const [documentsClear, setDocumentsClear] = useState(false);
  const [ownershipHistoryYears, setOwnershipHistoryYears] = useState('');

  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');

  /* ================= PACKAGE ================= */

  const [packages, setPackages] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState(null);

  /* ================= MEDIA ================= */

  const [existingImages, setExistingImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [videoUrl, setVideoUrl] = useState('');
  const fileRef = useRef();

  /* ================= UI ================= */

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /* ================= LOAD PACKAGES ================= */

  useEffect(() => {
    async function loadPackages() {
      try {
        const res = await propertyService.getPackages();
        setPackages(res.packages || []);
      } catch {
        setError('Failed to load packages');
      }
    }

    loadPackages();
  }, []);

  /* ================= LOAD EDIT ================= */

  useEffect(() => {
    if (isEdit) loadProperty();
    // eslint-disable-next-line
  }, [id, packages.length]);

  async function loadProperty() {
    setLoading(true);
    try {
      const res = await propertyService.get(id);
      const p = res.property;

      setTitle(p.title || '');
      setDescription(p.description || '');
      setPrice(p.price || '');
      setArea(p.area || '');
      setUnit(p.unit || 'acre');
      setAddress(p.address || '');
      setStatus(p.status || 'draft');
      setTags((p.tags || []).join(','));
      setAmenities((p.amenities || []).join(','));

      setSeoTitle(p.seoTitle || '');
      setSeoDescription(p.seoDescription || '');

      setHighlights((p.highlights || []).join(','));
      setIdealFor((p.idealFor || []).join(','));

      setLandType(p.legal?.landType || '');
      setDocumentsClear(Boolean(p.legal?.documentsClear));
      setOwnershipHistoryYears(p.legal?.ownershipHistoryYears || '');

      setLatitude(p.location?.coordinates?.[1] || '');
      setLongitude(p.location?.coordinates?.[0] || '');

      setExistingImages(p.images || []);
      setVideoUrl(p.videos?.[0]?.url || '');

      if (p.packageSnapshot?.packageId) {
        const pkg = packages.find(
          x => x._id === p.packageSnapshot.packageId
        );
        setSelectedPackage(pkg || null);
      }
    } catch (err) {
      setError(err.message || 'Failed to load property');
    } finally {
      setLoading(false);
    }
  }

  /* ================= IMAGE HANDLING ================= */

  function onSelectFiles(e) {
    if (!selectedPackage) return;

    const max = selectedPackage.limits.maxImages;
    const total = existingImages.length + newImages.length;
    const incoming = Array.from(e.target.files || []);

    const allowed = incoming.slice(0, max - total);

    if (allowed.length < incoming.length) {
      setError(`Image limit reached for ${selectedPackage.name} package`);
    }

    setNewImages(s => [...s, ...allowed]);
    fileRef.current.value = '';
  }

  function removeNewImageAt(idx) {
    setNewImages(s => s.filter((_, i) => i !== idx));
  }

  function removeExistingImageAt(idx) {
    setExistingImages(s => s.filter((_, i) => i !== idx));
  }

  /* ================= SUBMIT ================= */

  async function submit(e) {
    e.preventDefault();
    setError(null);

    if (!selectedPackage) {
      setError('Please select a package');
      return;
    }

    setLoading(true);

    try {
      const fd = new FormData();

      fd.append('packageId', selectedPackage._id);

      fd.append('title', title);
      fd.append('description', description);
      fd.append('price', price);
      fd.append('area', area);
      fd.append('unit', unit);
      fd.append('address', address);
      fd.append('status', status);

      fd.append('tags', tags);
      fd.append('amenities', amenities);

      fd.append('seoTitle', seoTitle);
      fd.append('seoDescription', seoDescription);

      fd.append('highlights', highlights);
      fd.append('idealFor', idealFor);

      fd.append('landType', landType);
      fd.append('documentsClear', documentsClear);
      fd.append('ownershipHistoryYears', ownershipHistoryYears);

      fd.append('latitude', latitude);
      fd.append('longitude', longitude);

      if (videoUrl) fd.append('videoUrl', videoUrl);

      newImages.forEach(f => fd.append('images', f));

      const res = isEdit
        ? await propertyService.update(id, fd)
        : await propertyService.create(fd);

      if (res.ok) {
        navigate(`/properties/${res.property._id}`);
      } else {
        setError(res.error || 'Save failed');
      }
    } catch (err) {
      setError(err.message || 'Network error');
    } finally {
      setLoading(false);
    }
  }

  /* ================= UI HELPERS ================= */

  const card =
    "bg-[#1e2229] rounded-2xl p-6 shadow-[6px_6px_12px_#14161a,-6px_-6px_12px_#242a32]";
  const inset =
    "bg-[#1e2229] rounded-xl px-4 py-3 text-gray-200 shadow-[inset_4px_4px_8px_#14161a,inset_-4px_-4px_8px_#242a32]";
  const label = "text-xs text-gray-400 mb-1 block";
  const actionBtn =
    "px-4 py-2 rounded-xl text-sm font-medium transition shadow-[4px_4px_8px_#14161a,-4px_-4px_8px_#242a32]";

  /* ================= RENDER ================= */

  return (
    <div className="text-gray-200 space-y-6">
      <h2 className="text-2xl font-semibold">
        {isEdit ? 'Edit Property' : 'Create Property'}
      </h2>

      <form onSubmit={submit} className={card + " space-y-6"}>

        {/* PACKAGE */}
        <div>
          <label className={label}>Listing Package</label>
          <select
            className={inset + " w-full"}
            value={selectedPackage?._id || ''}
            onChange={(e) =>
              setSelectedPackage(
                packages.find(p => p._id === e.target.value) || null
              )
            }
            required
          >
            <option value="">Select package</option>
            {packages.map(pkg => (
              <option key={pkg._id} value={pkg._id}>
                {pkg.name} ({pkg.durationDays} days)
              </option>
            ))}
          </select>

          {selectedPackage && (
            <p className="text-xs text-gray-400 mt-1">
              Max images: {selectedPackage.limits.maxImages} •
              Video: {selectedPackage.features.videoAllowed ? ' Yes' : ' No'}
            </p>
          )}
        </div>

        <Input label="Title" value={title} onChange={setTitle} />
        <Textarea label="Description" value={description} onChange={setDescription} />

        <Input label="SEO Title" value={seoTitle} onChange={setSeoTitle} />
        <Textarea
          label="SEO Description"
          rows={3}
          value={seoDescription}
          onChange={setSeoDescription}
        />

        <div className="grid grid-cols-3 gap-4">
          <Input label="Price" value={price} onChange={setPrice} type="number" />
          <Input label="Area" value={area} onChange={setArea} />
          <Input label="Unit" value={unit} onChange={setUnit} />
        </div>

        <Input label="Address" value={address} onChange={setAddress} />
        <Input label="Tags" value={tags} onChange={setTags} />
        <Input label="Amenities" value={amenities} onChange={setAmenities} />

        <Input label="Highlights" value={highlights} onChange={setHighlights} />
        <Input label="Ideal For" value={idealFor} onChange={setIdealFor} />

        <Input label="Land Type" value={landType} onChange={setLandType} />
        <Input
          label="Ownership History (years)"
          value={ownershipHistoryYears}
          onChange={setOwnershipHistoryYears}
        />

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={documentsClear}
            onChange={e => setDocumentsClear(e.target.checked)}
          />
          Documents Clear
        </label>

        <div className="grid grid-cols-2 gap-4">
          <Input label="Latitude" value={latitude} onChange={setLatitude} />
          <Input label="Longitude" value={longitude} onChange={setLongitude} />
        </div>

        {/* IMAGES */}
        <div>
          <label className={label}>Images</label>

          {existingImages.length > 0 && (
            <ImagePreviewList
              images={existingImages}
              onRemove={removeExistingImageAt}
            />
          )}

          <input
            ref={fileRef}
            type="file"
            multiple
            disabled={
              selectedPackage &&
              existingImages.length + newImages.length >=
                selectedPackage.limits.maxImages
            }
            onChange={onSelectFiles}
          />

          {newImages.length > 0 && (
            <ImagePreviewList
              images={newImages}
              onRemove={removeNewImageAt}
            />
          )}
        </div>

        {/* VIDEO */}
        {selectedPackage?.features.videoAllowed && (
          <Input
            label="Video URL (YouTube / Vimeo)"
            value={videoUrl}
            onChange={setVideoUrl}
          />
        )}

        {error && <div className="text-red-400 text-sm">{error}</div>}

        <div className="flex gap-3">
          <button disabled={loading} className={actionBtn}>
            {loading ? 'Saving…' : 'Save'}
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className={actionBtn}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );

  /* ================= SUB COMPONENTS ================= */

  function Input({ label: lbl, value, onChange, type = 'text' }) {
    return (
      <div>
        <label className={label}>{lbl}</label>
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          className={inset + ' w-full'}
        />
      </div>
    );
  }

  function Textarea({ label: lbl, value, onChange, rows = 4 }) {
    return (
      <div>
        <label className={label}>{lbl}</label>
        <textarea
          rows={rows}
          value={value}
          onChange={e => onChange(e.target.value)}
          className={inset + ' w-full resize-none'}
        />
      </div>
    );
  }
}
