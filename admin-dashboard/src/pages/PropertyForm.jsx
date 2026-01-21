import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import propertyService from '../services/propertyService';
import ImagePreviewList from '../components/ImagePreviewList';
import SyncfusionEditor from '../components/SyncfusionEditor';
import { useSearchParams } from 'react-router-dom';
function TagInput({ lbl, items, setItems, inputValue, setInputValue, placeholder, inset, labelStyle }) {
  const inputRef = React.useRef(null);

  const addItem = React.useCallback((e) => {
    if (e.key === 'Enter' || e.type === 'click') {
      e.preventDefault();
      const trimmed = inputValue.trim();
      if (trimmed) {
        setItems(prev => [...prev, trimmed]);
        setInputValue('');
        setTimeout(() => inputRef.current?.focus(), 0);
      }
    }
  }, [inputValue, setItems, setInputValue]);

  const removeItem = React.useCallback((index) => {
    setItems(prev => prev.filter((_, i) => i !== index));
  }, [setItems]);

  return (
    <div>
      <label className={labelStyle}>{lbl}</label>
      <div className="flex flex-wrap gap-2 mb-3">
        {items.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-1 bg-[#2a323c] px-3 py-1 rounded-full text-sm text-gray-200"
          >
            {item}
            <button
              type="button"
              onClick={() => removeItem(i)}
              className="text-red-400 hover:text-red-300 ml-1"
            >
              ×
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={addItem}
          placeholder={placeholder}
          className={`${inset} flex-1`}
        />
        <button
          type="button"
          onClick={addItem}
          className="px-4 py-2 bg-blue-600 rounded-xl text-sm hover:bg-blue-700 transition"
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default function PropertyForm() {


const { id } = useParams(); // <-- property id (edit mode)
const [searchParams] = useSearchParams();
const builderId = searchParams.get('builderId');
const {edit,isEdit} = useState(id);
const navigate = useNavigate();
  /* ================= CORE ================= */
  const [title, setTitle] = useState('Beautiful Riverside Farmland in Mysore');
  const [description, setDescription] = useState('5-acre fertile farmland with river access, clear title, and borewell. Ideal for organic farming or weekend retreat. East facing with tar road access.');
  const [price, setPrice] = useState('25000000');
  const [area, setArea] = useState('5');
  const [unit, setUnit] = useState('acre');
  const [address, setAddress] = useState('Near Nanjangud Road, Mysore District, Karnataka 571301');
  const [status, setStatus] = useState('draft');

  /* ================= ARRAY FIELDS (CHIP/TAG STYLE) ================= */
  const [tags, setTags] = useState(['river-view', 'organic-ready', 'clear-title', 'east-facing', 'investment']);
  const [amenities, setAmenities] = useState(['borewell', 'electricity', 'tar-road', 'fencing']);
  const [facilities, setFacilities] = useState(['farm-house', 'security', 'water-storage']);
  const [highlights, setHighlights] = useState([
    'Clear ownership documents',
    'Year-round water source',
    '30ft tar road access',
    'No litigation'
  ]);
  const [idealFor, setIdealFor] = useState(['organic-farming', 'weekend-home', 'long-term-investment']);
  const [waterSource, setWaterSource] = useState(['borewell', 'river']);

  // Temporary inputs (empty since values are pre-filled)
  const [tagInput, setTagInput] = useState('');
  const [amenityInput, setAmenityInput] = useState('');
  const [facilityInput, setFacilityInput] = useState('');
  const [highlightInput, setHighlightInput] = useState('');
  const [idealInput, setIdealInput] = useState('');
  const [waterInput, setWaterInput] = useState('');

  /* ================= SEO ================= */
  const [seoTitle, setSeoTitle] = useState('5 Acre Riverside Farmland for Sale in Mysore | Clear Title');
  const [seoDescription, setSeoDescription] = useState('Premium 5-acre farmland with river frontage, borewell, and road access in Mysore. Perfect for investment or organic farming. Clear documents.');

  /* ================= STRUCTURED LAND DATA ================= */
  const [landType, setLandType] = useState('Agricultural');
  const [documentsClear, setDocumentsClear] = useState(true);
  const [ownershipHistoryYears, setOwnershipHistoryYears] = useState('80');
  const [roadType, setRoadType] = useState('Tar Road');
  const [facing, setFacing] = useState('East');
  const [electricityAvailability, setElectricityAvailability] = useState(true);

  /* ================= NEARBY ================= */
  const [nearby, setNearby] = useState([
    { label: 'Mysore City', distance: '25 km' }
  ]);

  /* ================= LOCATION ================= */
  const [latitude, setLatitude] = useState('12.523731');
  const [longitude, setLongitude] = useState('76.894684');

  /* ================= PACKAGE ================= */
  const [packages, setPackages] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState(null);

  /* ================= MEDIA ================= */
  const [existingImages, setExistingImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [videoUrl, setVideoUrl] = useState('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  const [masterPlanFile, setMasterPlanFile] = useState(null);
  const [descriptionFile, setDescriptionFile] = useState(null);

  const fileRef = useRef();
  const masterPlanRef = useRef();
  const brochureRef = useRef();

  /* ================= UI ================= */
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /* ================= LOAD PACKAGES ================= */
  useEffect(() => {
    async function loadPackages() {
      try {
        const res = await propertyService.getPackages();
        setPackages(res.packages || []);

        // Auto-select Premium package when creating new property
        if (!isEdit) {
          const premium = res.packages?.find(p => p.name === 'Premium');
          if (premium) {
            setSelectedPackage(premium);
          }
        }
      } catch (err) {
        setError('Failed to load packages');
        console.error(err);
      }
    }
    loadPackages();
  }, [isEdit]);

  /* ================= LOAD PROPERTY (EDIT MODE) ================= */
useEffect(() => {
  if (isEdit && id) loadProperty();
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

      setTags(p.tags || []);
      setAmenities(p.amenities || []);
      setFacilities(p.facilities || []);
      setHighlights(p.highlights || []);
      setIdealFor(p.idealFor || []);
      setWaterSource(p.waterSource || []);

      setSeoTitle(p.seoTitle || '');
      setSeoDescription(p.seoDescription || '');

      setLandType(p.legal?.landType || '');
      setDocumentsClear(Boolean(p.legal?.documentsClear));
      setOwnershipHistoryYears(p.legal?.ownershipHistoryYears || '');

      setRoadType(p.roadType || '');
      setFacing(p.facing || '');
      setElectricityAvailability(Boolean(p.electricityAvailability));

      setNearby(p.nearby?.length ? p.nearby : [{ label: '', distance: '' }]);

      setLatitude(p.location?.coordinates?.[1] || '');
      setLongitude(p.location?.coordinates?.[0] || '');

      setExistingImages(p.images || []);
      setVideoUrl(p.videos?.[0]?.url || '');

      setMasterPlanFile(p.masterPlan?.url ? p.masterPlan : null);
      setDescriptionFile(p.descriptionFile?.url ? p.descriptionFile : null);

      if (p.packageSnapshot?.packageId && packages.length > 0) {
        const pkg = packages.find(x => x._id === p.packageSnapshot.packageId);
        setSelectedPackage(pkg || null);
      }
    } catch (err) {
      setError(err.message || 'Failed to load property');
    } finally {
      setLoading(false);
    }
  }

  /* ================= FILE HANDLING ================= */
  function onSelectImages(e) {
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

  function onSelectMasterPlan(e) {
    if (e.target.files[0]) setMasterPlanFile(e.target.files[0]);
    masterPlanRef.current.value = '';
  }

  function onSelectDescriptionFile(e) {
    if (e.target.files[0]) setDescriptionFile(e.target.files[0]);
    brochureRef.current.value = '';
  }

  function removeNewImageAt(idx) {
    setNewImages(s => s.filter((_, i) => i !== idx));
  }

  function removeExistingImageAt(idx) {
    setExistingImages(s => s.filter((_, i) => i !== idx));
  }

  /* ================= NEARBY HANDLING ================= */
  function addNearby() {
    setNearby(s => [...s, { label: '', distance: '' }]);
  }

  function updateNearby(index, field, value) {
    setNearby(s => s.map((item, i) => (i === index ? { ...item, [field]: value } : item)));
  }

  function removeNearby(index) {
    setNearby(s => s.filter((_, i) => i !== index));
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

      fd.append('tags', tags.join(','));
      fd.append('amenities', amenities.join(','));
      fd.append('facilities', facilities.join(','));
      fd.append('highlights', highlights.join(','));
      fd.append('idealFor', idealFor.join(','));
      fd.append('waterSource', waterSource.join(','));

      fd.append('seoTitle', seoTitle);
      fd.append('seoDescription', seoDescription);

      fd.append('landType', landType);
      fd.append('documentsClear', documentsClear);
      fd.append('ownershipHistoryYears', ownershipHistoryYears);

      fd.append('roadType', roadType);
      fd.append('facing', facing);
      fd.append('electricityAvailability', electricityAvailability);

      fd.append('latitude', latitude);
      fd.append('longitude', longitude);

      if (videoUrl) fd.append('videoUrl', videoUrl);

      newImages.forEach(f => fd.append('images', f));

      if (masterPlanFile && masterPlanFile instanceof File) fd.append('masterPlan', masterPlanFile);
      if (descriptionFile && descriptionFile instanceof File) fd.append('descriptionFile', descriptionFile);

      fd.append('nearby', JSON.stringify(nearby.filter(n => n.label.trim() && n.distance.trim())));

      const res = isEdit
        ? await propertyService.update(id, fd)
        : await propertyService.create(fd, builderId);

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

  /* ================= STYLES ================= */
  const card = "bg-[#1e2229] rounded-2xl p-6 shadow-[6px_6px_12px_#14161a,-6px_-6px_12px_#242a32]";
  const inset = "bg-[#1e2229] rounded-xl px-4 py-3 text-gray-200 shadow-[inset_4px_4px_8px_#14161a,inset_-4px_-4px_8px_#242a32]";
  const labelStyle = "text-xs text-gray-400 mb-1 block";
  const actionBtn = "px-4 py-2 rounded-xl text-sm font-medium transition shadow-[4px_4px_8px_#14161a,-4px_-4px_8px_#242a32]";

  /* ================= RENDER ================= */
  return (
    <div className="text-gray-200 space-y-6">
      <h2 className="text-2xl font-semibold">
        {isEdit ? 'Edit Property' : 'Create Property'}
      </h2>

      <form onSubmit={submit} className={card + " space-y-8"}>

        {/* PACKAGE */}
        <div>
          <label className={labelStyle}>Listing Package</label>
          <select
            className={inset + " w-full"}
            value={selectedPackage?._id || ''}
            onChange={e => setSelectedPackage(packages.find(p => p._id === e.target.value) || null)}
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
              Max images: {selectedPackage.limits.maxImages} • Video: {selectedPackage.permissions?.showVideo ? 'Yes' : 'No'}
            </p>
          )}
        </div>

        {/* TITLE & DESCRIPTION */}
        <div>
          <label className={labelStyle}>Title</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} className={inset + ' w-full'} required />
        </div>

        <div>
          <label className={labelStyle}>Description</label>
          <SyncfusionEditor value={description} onChange={setDescription} />
        </div>

        {/* MASTER PLAN & BROCHURE */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelStyle}>Master Plan (PDF/Image)</label>
            <input type="file" accept="image/*,.pdf" ref={masterPlanRef} onChange={onSelectMasterPlan} className={inset + " w-full"} />
            {masterPlanFile && !(masterPlanFile instanceof File) && (
              <p className="text-xs text-gray-400 mt-1">
                Current: <a href={masterPlanFile.url} target="_blank" rel="noreferrer" className="underline">View</a>
              </p>
            )}
            {masterPlanFile instanceof File && <p className="text-xs text-green-400 mt-1">Selected: {masterPlanFile.name}</p>}
          </div>

          <div>
            <label className={labelStyle}>Brochure / Description File (PDF)</label>
            <input type="file" accept=".pdf" ref={brochureRef} onChange={onSelectDescriptionFile} className={inset + " w-full"} />
            {descriptionFile && !(descriptionFile instanceof File) && (
              <p className="text-xs text-gray-400 mt-1">
                Current: <a href={descriptionFile.url} target="_blank" rel="noreferrer" className="underline">View</a>
              </p>
            )}
            {descriptionFile instanceof File && <p className="text-xs text-green-400 mt-1">Selected: {descriptionFile.name}</p>}
          </div>
        </div>

        {/* SEO */}
        <div>
          <label className={labelStyle}>SEO Title</label>
          <input type="text" value={seoTitle} onChange={e => setSeoTitle(e.target.value)} className={inset + ' w-full'} />
        </div>

        <div>
          <label className={labelStyle}>SEO Description</label>
          <textarea rows={3} value={seoDescription} onChange={e => setSeoDescription(e.target.value)} className={inset + ' w-full resize-none'} />
        </div>

        {/* PRICE / AREA */}
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className={labelStyle}>Price</label>
            <input type="number" value={price} onChange={e => setPrice(e.target.value)} className={inset + ' w-full'} />
          </div>
          <div>
            <label className={labelStyle}>Area</label>
            <input type="number" value={area} onChange={e => setArea(e.target.value)} className={inset + ' w-full'} />
          </div>
          <div>
            <label className={labelStyle}>Unit</label>
            <select value={unit} onChange={e => setUnit(e.target.value)} className={inset + ' w-full'}>
              <option value="acre">Acre</option>
              <option value="guntha">Guntha</option>
              <option value="sqft">Sq Ft</option>
            </select>
          </div>
        </div>

        <div>
          <label className={labelStyle}>Address</label>
          <input type="text" value={address} onChange={e => setAddress(e.target.value)} className={inset + ' w-full'} />
        </div>

        {/* TAG INPUTS */}
        <TagInput lbl="Tags" items={tags} setItems={setTags} inputValue={tagInput} setInputValue={setTagInput} placeholder="e.g. farmland, river view" inset={inset} labelStyle={labelStyle} />
        <TagInput lbl="Amenities" items={amenities} setItems={setAmenities} inputValue={amenityInput} setInputValue={setAmenityInput} placeholder="e.g. fencing, gate" inset={inset} labelStyle={labelStyle} />
        <TagInput lbl="Facilities" items={facilities} setItems={setFacilities} inputValue={facilityInput} setInputValue={setFacilityInput} placeholder="e.g. borewell, pump house" inset={inset} labelStyle={labelStyle} />
        <TagInput lbl="Highlights" items={highlights} setItems={setHighlights} inputValue={highlightInput} setInputValue={setHighlightInput} placeholder="e.g. clear title, east facing" inset={inset} labelStyle={labelStyle} />
        <TagInput lbl="Ideal For" items={idealFor} setItems={setIdealFor} inputValue={idealInput} setInputValue={setIdealInput} placeholder="e.g. farmhouse, investment" inset={inset} labelStyle={labelStyle} />
        <TagInput lbl="Water Source" items={waterSource} setItems={setWaterSource} inputValue={waterInput} setInputValue={setWaterInput} placeholder="e.g. borewell, river, canal" inset={inset} labelStyle={labelStyle} />

        {/* STRUCTURED LAND INFO */}
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className={labelStyle}>Road Type</label>
            <input type="text" value={roadType} onChange={e => setRoadType(e.target.value)} className={inset + ' w-full'} />
          </div>
          <div>
            <label className={labelStyle}>Facing</label>
            <input type="text" value={facing} onChange={e => setFacing(e.target.value)} className={inset + ' w-full'} />
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={electricityAvailability} onChange={e => setElectricityAvailability(e.target.checked)} />
              Electricity Availability
            </label>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className={labelStyle}>Land Type</label>
            <input type="text" value={landType} onChange={e => setLandType(e.target.value)} className={inset + ' w-full'} />
          </div>
          <div>
            <label className={labelStyle}>Ownership History (years)</label>
            <input type="number" value={ownershipHistoryYears} onChange={e => setOwnershipHistoryYears(e.target.value)} className={inset + ' w-full'} />
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={documentsClear} onChange={e => setDocumentsClear(e.target.checked)} />
              Documents Clear
            </label>
          </div>
        </div>

        {/* NEARBY PLACES */}
        <div>
          <label className={labelStyle}>Nearby Places</label>
          {nearby.map((item, i) => (
            <div key={i} className="grid grid-cols-3 gap-2 mb-2 items-center">
              <input placeholder="Label (e.g. School)" value={item.label} onChange={e => updateNearby(i, 'label', e.target.value)} className={inset} />
              <input placeholder="Distance (e.g. 2 km)" value={item.distance} onChange={e => updateNearby(i, 'distance', e.target.value)} className={inset} />
              <button type="button" onClick={() => removeNearby(i)} className="text-red-400 text-sm">Remove</button>
            </div>
          ))}
          <button type="button" onClick={addNearby} className="text-sm text-blue-400">+ Add Nearby Place</button>
        </div>

        {/* LOCATION */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelStyle}>Latitude</label>
            <input type="text" value={latitude} onChange={e => setLatitude(e.target.value)} className={inset + ' w-full'} />
          </div>
          <div>
            <label className={labelStyle}>Longitude</label>
            <input type="text" value={longitude} onChange={e => setLongitude(e.target.value)} className={inset + ' w-full'} />
          </div>
        </div>

        {/* IMAGES */}
        <div>
          <label className={labelStyle}>Images</label>
          {existingImages.length > 0 && <ImagePreviewList images={existingImages} onRemove={removeExistingImageAt} />}
          <input
            ref={fileRef}
            type="file"
            multiple
            accept="image/*"
            disabled={selectedPackage && existingImages.length + newImages.length >= selectedPackage.limits.maxImages}
            onChange={onSelectImages}
            className="mt-2"
          />
          {newImages.length > 0 && <ImagePreviewList images={newImages} onRemove={removeNewImageAt} />}
        </div>

        {/* VIDEO */}
        {selectedPackage?.permissions?.showVideo && (
          <div>
            <label className={labelStyle}>Video URL (YouTube / Vimeo)</label>
            <input type="text" value={videoUrl} onChange={e => setVideoUrl(e.target.value)} className={inset + ' w-full'} />
          </div>
        )}

        {/* ERROR & ACTIONS */}
        {error && <div className="text-red-400 text-sm">{error}</div>}

        <div className="flex gap-3">
          <button disabled={loading} className={actionBtn + " bg-blue-600 hover:bg-blue-700"}>
            {loading ? 'Saving…' : 'Save'}
          </button>
          <button type="button" onClick={() => navigate(-1)} className={actionBtn}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}