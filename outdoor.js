(() => {
  const mountainGallery = document.querySelector('#mountain-gallery');
  const dialog = document.querySelector('#outdoor-dialog');
  const details = document.querySelector('#outdoor-details');
  const fullPhoto = document.querySelector('#outdoor-photo-dialog');
  let destinations = [], selectedId = null, photoIndex = 0, detailToken = 0, fullDestination = null;
  const text = (parent, tag, value, className) => { const el = document.createElement(tag); if (className) el.className = className; el.textContent = value; parent.append(el); return el; };
  const fileSrc = photo => typeof photo === 'string' ? photo : photo?.src;
  const safeLink = url => { try { return ['https:', 'http:'].includes(new URL(url).protocol); } catch { return false; } };
  const matches = () => true;
  function updateSelection() {
    document.querySelectorAll('.outdoor-card').forEach(el => el.classList.toggle('selected', el.dataset.id === selectedId));
  }
  function renderStats() {
    const stats = document.querySelector('#outdoor-stats'); if (!stats) return; stats.replaceChildren();
    const mountains = destinations.filter(d => d.category === 'Mountain').length;
    const values = [[destinations.length, 'Destinations Explored'], [mountains, 'Mountain Destinations'], [destinations.length - mountains, 'Other Natural Destinations'], [new Set(destinations.map(d => d.continent).filter(Boolean)).size, 'Continents Explored']];
    values.forEach(([number, label]) => { const span = document.createElement('span'); const strong = document.createElement('strong'); strong.textContent = number; span.append(strong, ` ${label}`); stats.append(span); });
    const reached = destinations.map(d => d.highestElevationReachedMeters).filter(v => Number.isFinite(v));
    if (reached.length) { const span = document.createElement('span'); const strong = document.createElement('strong'); strong.textContent = `${Math.max(...reached).toLocaleString()} m`; span.append(strong, ' Highest Elevation Reached'); stats.append(span); }
    const summed = (key, label, suffix) => { const vals=destinations.map(d=>d[key]).filter(Number.isFinite); if(!vals.length)return; const span=document.createElement('span'), strong=document.createElement('strong'); strong.textContent=`${vals.reduce((a,b)=>a+b,0).toLocaleString()} ${suffix}`; span.append(strong, ` ${label}`);stats.append(span); };
    const summits=destinations.filter(d=>d.explorationStatus==='Summited').length; if(summits){const s=document.createElement('span');const n=document.createElement('strong');n.textContent=summits;s.append(n,' Summits Completed');stats.append(s);}
    const trails=destinations.filter(d=>d.trailCompleted===true).length; if(trails){const s=document.createElement('span');const n=document.createElement('strong');n.textContent=trails;s.append(n,' Trails Completed');stats.append(s);}
    summed('distanceKm','Recorded Distance','km'); summed('elevationGainMeters','Recorded Elevation Gain','m');
  }
  function card(d) {
    const button = document.createElement('button'); button.type='button';button.className='outdoor-card';button.dataset.id=d.id;
    button.setAttribute('aria-label',`Explore ${d.name}`);
    const art=document.createElement('div');art.className='outdoor-art';
    if (d.illustrationPath) { const img=document.createElement('img');img.src=d.illustrationPath;img.alt='';img.loading='lazy';art.append(img); }
    else text(art,'span','Illustration in preparation','outdoor-placeholder');
    if (d.coverImage) { const img=document.createElement('img');img.className='outdoor-photo-preview';img.src=fileSrc(d.coverImage);img.alt='';img.loading='lazy';art.append(img); }
    text(art,'span','Explore ↗','outdoor-explore');button.append(art);
    const info=document.createElement('span');info.className='outdoor-card-info';info.style.display='block';text(info,'span',d.name,'outdoor-card-name');
    const elevation = d.peakElevationMeters == null ? (d.category === 'Mountain' ? 'Elevation to be verified · ' : '') : `Reference peak · ${d.peakElevationMeters.toLocaleString()} m · `;
    text(info,'span',elevation+d.region,'outdoor-card-meta');button.append(info);button.addEventListener('click',()=>openDestination(d));return button;
  }
  function renderGalleries() {
    const visible=destinations.filter(matches);
    visible.sort((a,b)=>{if(a.peakElevationMeters==null)return b.peakElevationMeters==null?a.name.localeCompare(b.name):1;if(b.peakElevationMeters==null)return -1;return a.peakElevationMeters-b.peakElevationMeters; });
    mountainGallery.replaceChildren(...visible.map(card));
    if(!visible.length)text(mountainGallery,'p','No destinations to display.','outdoor-note');updateSelection();
  }
  function showPhotos(destination) {
    const photos=(destination.galleryImages || []).filter(fileSrc); if(!photos.length)return;
    const photo=photos[photoIndex];const button=document.createElement('button');button.type='button';button.className='outdoor-photo-button';button.setAttribute('aria-label','View photograph full screen');
    const img=document.createElement('img');img.className='outdoor-detail-photo';img.src=fileSrc(photo);img.alt=photo.alt || `${destination.name} photograph`;img.loading='lazy';button.append(img);details.append(button);
    button.addEventListener('click',()=>{fullDestination=destination;updateFullPhoto();fullPhoto.showModal();});
    if(photos.length>1){const controls=document.createElement('div');controls.className='outdoor-carousel-controls';const prev=document.createElement('button');prev.type='button';prev.textContent='←';prev.setAttribute('aria-label','Previous photo');const count=document.createElement('span');count.textContent=`${photoIndex+1} / ${photos.length}`;const next=document.createElement('button');next.type='button';next.textContent='→';next.setAttribute('aria-label','Next photo');prev.addEventListener('click',()=>{photoIndex=(photoIndex+photos.length-1)%photos.length;renderDetails(destination);});next.addEventListener('click',()=>{photoIndex=(photoIndex+1)%photos.length;renderDetails(destination);});controls.append(prev,count,next);details.append(controls);}
  }
  function updateFullPhoto() {
    const photos=(fullDestination?.galleryImages || []).filter(fileSrc);if(!photos.length)return;
    const photo=photos[photoIndex], img=fullPhoto.querySelector('img');img.src=fileSrc(photo);img.alt=photo.alt || `${fullDestination.name} photograph`;
    document.querySelector('.outdoor-full-controls').hidden=photos.length<2;document.querySelector('#outdoor-photo-count').textContent=`${photoIndex+1} / ${photos.length}`;
  }
  function moveFullPhoto(step){const photos=(fullDestination?.galleryImages || []).filter(fileSrc);if(!photos.length)return;photoIndex=(photoIndex+step+photos.length)%photos.length;updateFullPhoto();}
  document.querySelector('#outdoor-photo-close').addEventListener('click',()=>fullPhoto.close());
  document.querySelector('#outdoor-photo-prev').addEventListener('click',()=>moveFullPhoto(-1));
  document.querySelector('#outdoor-photo-next').addEventListener('click',()=>moveFullPhoto(1));
  fullPhoto.addEventListener('keydown',event=>{if(event.key==='ArrowLeft')moveFullPhoto(-1);if(event.key==='ArrowRight')moveFullPhoto(1);});
  fullPhoto.addEventListener('close',()=>{if(fullDestination && dialog.open)renderDetails(fullDestination);fullDestination=null;});
  async function renderRoute(destination, target, token) {
    try { const response=await fetch(destination.gpxPath); if(!response.ok)throw Error('Route unavailable');const xml=new DOMParser().parseFromString(await response.text(),'application/xml');if(xml.querySelector('parsererror'))throw Error('Invalid GPX');const segments=[...xml.querySelectorAll('trkseg, rte')].map(segment=>[...segment.querySelectorAll('trkpt, rtept')].filter(p=>p.hasAttribute('lon')&&p.hasAttribute('lat')).map(p=>[Number(p.getAttribute('lon')),Number(p.getAttribute('lat'))]).filter(p=>p.every(Number.isFinite))).filter(points=>points.length>=2);if(!segments.length)throw Error('Route has too few points');if(token!==detailToken)return;
      const line={type:'MultiLineString',coordinates:segments};const p=d3.geoMercator().fitExtent([[12,12],[488,208]],line);const route=d3.select(target).append('svg').attr('class','outdoor-route').attr('viewBox','0 0 500 220').attr('role','img').attr('aria-label',`Recorded GPX route for ${destination.name}`);route.append('path').attr('d',d3.geoPath(p)(line));
    } catch {if(token===detailToken)text(target,'p','The route file could not be displayed.','outdoor-note');}
  }
  function renderDetails(d) {
    const token=++detailToken;details.replaceChildren();
    const header=document.createElement('header');header.className='destination-header';details.append(header);
    const title=text(header,'h2',d.name);title.id='outdoor-dialog-title';text(header,'p',d.region,'destination-location');
    if(d.illustrationPath && !(d.galleryImages || []).filter(fileSrc).length){const art=document.createElement('img');art.className='destination-illustration';art.src=d.illustrationPath;art.alt='';details.append(art);}
    if(d.description){const about=document.createElement('section');about.className='destination-about';text(about,'h3','About this place');text(about,'p',d.description,'destination-description');details.append(about);}
    if(d.peakElevationMeters!=null){const fact=document.createElement('div');fact.className='destination-fact';text(fact,'span',d.peakName ? `HIGHEST PEAK · ${d.peakName}` : 'REFERENCE PEAK','destination-fact-label');text(fact,'span',`${d.peakElevationMeters.toLocaleString()} m${d.peakElevationFeet != null ? ` (${d.peakElevationFeet.toLocaleString()} ft)` : ''}`,'destination-fact-value');details.append(fact);}
    if(d.highestElevationReachedMeters!=null)text(details,'p',`Personal highest elevation reached · ${d.highestElevationReachedMeters.toLocaleString()} m`,'outdoor-detail-meta');
    showPhotos(d);
    const fields=[['Visit date',d.visitDate],['Trail',d.trailName],['Distance',d.distanceKm!=null?`${d.distanceKm} km`:null],['Elevation gain',d.elevationGainMeters!=null?`${d.elevationGainMeters} m`:null],['Duration',d.durationMinutes!=null?`${d.durationMinutes} min`:null],['Difficulty',d.difficulty]];
    for(const [label,value] of fields)if(value!=null && value!=='')text(details,'p',`${label} · ${value}`,'outdoor-detail-meta');
    if(d.personalNotes){text(details,'h3','Journal');text(details,'p',d.personalNotes);}
    if(d.gpxPath){text(details,'h3','Recorded route');const target=document.createElement('div');details.append(target);renderRoute(d,target,token);}
  }
  function openDestination(d) { selectedId=d.id;photoIndex=0;renderDetails(d);updateSelection();if(!dialog.open)dialog.showModal(); }
  document.querySelector('.outdoor-dialog-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>{detailToken++;document.querySelector(`.outdoor-card[data-id="${selectedId}"]`)?.focus({preventScroll:true});});
  d3.json('data/outdoor-destinations.json').then(data=>{
    destinations=data.destinations;renderStats();renderGalleries();
  }).catch(()=>{document.querySelector('#outdoor-error').hidden=false;});
})();
