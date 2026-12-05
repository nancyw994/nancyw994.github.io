(() => {
  const svg = d3.select('#park-map');
  const mapFrame = document.querySelector('.map-frame');
  const tooltip = document.querySelector('#park-tooltip');
  const panel = document.querySelector('#park-panel');
  const projection = d3.geoAlbersUsa().scale(1280).translate([480, 300]);
  const path = d3.geoPath();
  const layer = svg.append('g');
  const stateLayer = layer.append('g');
  const markerLayer = layer.append('g');
  const zoom = d3.zoom().scaleExtent([1, 5]).on('zoom', event => layer.attr('transform', event.transform));
  svg.call(zoom).on('dblclick.zoom', null);
  document.querySelector('#zoom-in').addEventListener('click', () => svg.transition().duration(250).call(zoom.scaleBy, 1.5));
  document.querySelector('#zoom-out').addEventListener('click', () => svg.transition().duration(250).call(zoom.scaleBy, 1 / 1.5));
  document.querySelector('#zoom-reset').addEventListener('click', () => svg.transition().duration(350).call(zoom.transform, d3.zoomIdentity));
  const abbreviations = {'01':'AL','02':'AK','04':'AZ','05':'AR','06':'CA','08':'CO','09':'CT','10':'DE','11':'DC','12':'FL','13':'GA','15':'HI','16':'ID','17':'IL','18':'IN','19':'IA','20':'KS','21':'KY','22':'LA','23':'ME','24':'MD','25':'MA','26':'MI','27':'MN','28':'MS','29':'MO','30':'MT','31':'NE','32':'NV','33':'NH','34':'NJ','35':'NM','36':'NY','37':'NC','38':'ND','39':'OH','40':'OK','41':'OR','42':'PA','44':'RI','45':'SC','46':'SD','47':'TN','48':'TX','49':'UT','50':'VT','51':'VA','53':'WA','54':'WV','55':'WI','56':'WY'};
  let parks = [], selected = null, photoIndex = 0;
  const position = p => p.id === 'npsa' ? [635, 574] : p.id === 'viis' ? [825, 574] : projection([p.longitude, p.latitude]);
  function clearTooltip(){ tooltip.hidden = true; tooltip.replaceChildren(); }
  function showTooltip(event, park) {
    tooltip.replaceChildren();
    if (park.photos?.length) { const img = document.createElement('img'); img.src = park.photos[0].src; img.alt = ''; tooltip.append(img); }
    const name = document.createElement('span'); name.textContent = park.name; tooltip.append(name); tooltip.hidden = false;
    const box = mapFrame.getBoundingClientRect(); const target = event.currentTarget.getBoundingClientRect();
    tooltip.style.left = `${Math.max(4, Math.min(box.width - tooltip.offsetWidth - 4, target.left - box.left + target.width / 2 + 10))}px`;
    tooltip.style.top = `${Math.max(4, target.top - box.top - tooltip.offsetHeight - 8)}px`;
  }
  function addText(tag, className, value){ const el = document.createElement(tag); if(className) el.className = className; el.textContent = value; panel.append(el); return el; }
  function renderPanel() {
    if (!selected) return;
    panel.replaceChildren(); addText('p','panel-eyebrow',selected.visited === true ? 'A PLACE REMEMBERED' : 'NATIONAL PARK');
    addText('h2','',selected.name); addText('p','panel-state',selected.state);
    if (selected.visitDate) addText('p','',`Visited ${selected.visitDate}`);
    if (selected.summary) {
      addText('p','park-summary',selected.summary);
      if (selected.summarySource) { const attribution = addText('p','park-summary-credit',''); const link = document.createElement('a'); link.href = selected.summarySource; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = 'National Park Service'; attribution.append('About this park · ', link); }
    }
    if (selected.description) addText('p','',selected.description);
    const photos = selected.photos || [];
    if (!photos.length) { addText('p','panel-note','Personal photographs and visit details can be added here.'); return; }
    const photo = photos[photoIndex]; const button = document.createElement('button'); button.className='photo-thumb'; button.type='button'; button.setAttribute('aria-label','View photograph full screen');
    const img = document.createElement('img'); img.className='panel-photo'; img.src=photo.src; img.alt=photo.alt || selected.name; button.append(img); panel.append(button);
    button.addEventListener('click',()=>{ const dialog=document.querySelector('#photo-dialog'); const full=dialog.querySelector('img'); full.src=photo.src; full.alt=img.alt; dialog.showModal(); });
    if (photo.kind === 'reference') {
      const credit = document.createElement('p'); credit.className = 'photo-credit';
      credit.append(document.createTextNode(`Reference photo · ${photo.credit} · `));
      const license = document.createElement('a'); license.href = photo.licenseUrl; license.textContent = photo.license; license.target = '_blank'; license.rel = 'noopener noreferrer';
      const source = document.createElement('a'); source.href = photo.source; source.textContent = 'Source'; source.target = '_blank'; source.rel = 'noopener noreferrer';
      credit.append(license, document.createTextNode(' · '), source); panel.append(credit);
    }
    if (photos.length > 1) { const controls=document.createElement('div'); controls.className='photo-controls'; const prev=document.createElement('button'); prev.textContent='←'; prev.setAttribute('aria-label','Previous photo'); const count=document.createElement('span'); count.textContent=`${photoIndex+1} / ${photos.length}`; const next=document.createElement('button'); next.textContent='→'; next.setAttribute('aria-label','Next photo'); prev.onclick=()=>{photoIndex=(photoIndex+photos.length-1)%photos.length;renderPanel();}; next.onclick=()=>{photoIndex=(photoIndex+1)%photos.length;renderPanel();}; controls.append(prev,count,next);panel.append(controls); }
  }
  function renderMarkers() {
    const visible = parks.filter(p => position(p));
    const markers = markerLayer.selectAll('g.park-marker').data(visible, d => d.id).join(enter => { const g=enter.append('g').attr('class','park-marker').attr('role','button').attr('tabindex',0); g.append('circle').attr('class','ring').attr('r',9); g.append('circle').attr('class','dot').attr('r',4); return g; });
    markers.attr('transform', d => `translate(${position(d)})`).classed('is-visited', d => d.visited === true).classed('is-selected', d => selected?.id === d.id).attr('aria-label', d => `${d.name}, ${d.state}${d.visited === true ? ', visited' : ''}`).on('mouseenter focus',showTooltip).on('mouseleave blur',clearTooltip).on('click', (event,d)=>{event.stopPropagation(); selected=d;photoIndex=0;renderMarkers();renderPanel();}).on('keydown',(event,d)=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();selected=d;photoIndex=0;renderMarkers();renderPanel();}});
  }
  document.querySelector('#photo-close').addEventListener('click',()=>document.querySelector('#photo-dialog').close());
  Promise.all([d3.json('assets/us-states-albers.json'),d3.json('assets/national-parks.json')]).then(([us,data])=>{
    parks=data.parks;
    const states=topojson.feature(us,us.objects.states).features;
    stateLayer.selectAll('path').data(states).join('path').attr('class','state-shape').attr('d',path);
    stateLayer.selectAll('text.state-label').data(states.filter(d=>abbreviations[String(d.id).padStart(2,'0')])).join('text').attr('class','state-label').attr('transform',d=>`translate(${path.centroid(d)})`).text(d=>abbreviations[String(d.id).padStart(2,'0')]);
    layer.append('text').attr('class','territory-label').attr('x',655).attr('y',577).text('AMERICAN SAMOA');
    layer.append('text').attr('class','territory-label').attr('x',845).attr('y',577).text('U.S. VIRGIN ISLANDS');
    renderMarkers();
  }).catch(()=>{ document.querySelector('#atlas-error').hidden=false; });
})();
