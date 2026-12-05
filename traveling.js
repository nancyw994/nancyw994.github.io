(() => {
  const svg = d3.select('#travel-globe');
  const name = document.querySelector('#country-name');
  const panel = document.querySelector('#country-panel');
  const projection = d3.geoOrthographic().translate([350, 350]).scale(305).clipAngle(90).precision(0.35).rotate([100, -20]);
  const path = d3.geoPath(projection);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let countries, labelLayer, features = [], capitals = new Map(), landmarks = {}, hovering = false, dragging = false, focused = false, lastTime = 0, requestId = 0;
  const wikiAliases = { 'United States of America':'United States', 'Dem. Rep. Congo':'Democratic Republic of the Congo', 'Congo':'Republic of the Congo', 'S. Sudan':'South Sudan', 'Central African Rep.':'Central African Republic', 'Dominican Rep.':'Dominican Republic', 'Eq. Guinea':'Equatorial Guinea', 'eSwatini':'Eswatini', 'W. Sahara':'Western Sahara', 'Bosnia and Herz.':'Bosnia and Herzegovina', 'N. Cyprus':'Northern Cyprus', 'Czechia':'Czech Republic', 'Solomon Is.':'Solomon Islands', 'Falkland Is.':'Falkland Islands', 'Fr. S. Antarctic Lands':'French Southern and Antarctic Lands' };
  function cleanText(value) { return new DOMParser().parseFromString(value || '', 'text/html').body.textContent.trim(); }
  function setName(value) { name.textContent = value || ''; }
  function redraw() {
    if (!countries) return;
    countries.attr('d', path);
    const r = projection.rotate(); const center = [-r[0], -r[1]]; const occupied = [];
    labelLayer.selectAll('g.capital-label').each(function(d) {
      const coordinate = [d.longitude, d.latitude];
      if (d3.geoDistance(center, coordinate) >= Math.PI / 2 - .01) { d3.select(this).attr('display','none'); return; }
      const point = projection(coordinate);
      if (!point || occupied.some(other => Math.abs(other[0]-point[0]) < 36 && Math.abs(other[1]-point[1]) < 15)) { d3.select(this).attr('display','none'); return; }
      occupied.push(point); d3.select(this).attr('display',null).attr('transform',`translate(${point[0]},${point[1]})`);
    });
  }
  function safeLink(text, href) { const a=document.createElement('a'); a.textContent=text; a.href=href; a.target='_blank'; a.rel='noopener noreferrer'; return a; }
  async function showCountry(d, recenter = false) {
    const id = String(d.id); const capital = capitals.get(id); const displayName = d.properties.name; const token = ++requestId;
    if (recenter) { const center = d3.geoCentroid(d); projection.rotate([-center[0], -center[1], 0]); redraw(); }
    panel.hidden=false; document.querySelector('#travel-layout').classList.add('has-selection');
    panel.replaceChildren();
    const heading=document.createElement('h2'); heading.textContent=displayName; panel.append(heading);
    if (capital) { const p=document.createElement('p'); p.className='country-capital'; p.textContent=`Capital · ${capital.capital}`; panel.append(p); }
    const loading=document.createElement('p'); loading.className='country-loading'; loading.textContent='Loading country details…'; panel.append(loading);
    const title=wikiAliases[displayName] || displayName;
    const summaryUrl=`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g,'_'))}`;
    const params=new URLSearchParams({action:'query',generator:'search',gsrsearch:`${title} landmark photograph -painting -map`,gsrnamespace:'6',gsrlimit:'8',prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:'800',format:'json',origin:'*'});
    const curated = landmarks[id];
    const result=await Promise.allSettled([curated?.description ? Promise.resolve(null) : fetch(summaryUrl).then(r=>{if(!r.ok)throw Error(); return r.json();}),curated ? Promise.resolve(null) : fetch(`https://commons.wikimedia.org/w/api.php?${params}`).then(r=>{if(!r.ok)throw Error(); return r.json();})]);
    if(token!==requestId)return;
    loading.remove();
    if (curated) {
      const image=document.createElement('img');image.className='country-photo';image.src=curated.src;image.alt=curated.title;image.loading='lazy';panel.append(image);
      const credit=document.createElement('p');credit.className='country-credit';credit.append(document.createTextNode(`${curated.title} · ${curated.credit} · `),safeLink(`${curated.license} / source`,curated.source));panel.append(credit);
    } else if(result[1].status==='fulfilled') {
      const pages=Object.values(result[1].value.query?.pages || {}).sort((a,b)=>a.index-b.index);
      const photo=pages.find(p=>{ const info=p.imageinfo?.[0], license=cleanText(info?.extmetadata?.LicenseShortName?.value); return /\.(jpe?g|png)$/i.test(p.title) && !/painting|map|flag|drawing|illustration/i.test(p.title) && info?.thumburl && /^(CC BY|CC0|Public domain)/i.test(license); });
      if(photo){const info=photo.imageinfo[0], meta=info.extmetadata, image=document.createElement('img'); image.className='country-photo'; image.src=info.thumburl; image.alt=photo.title.replace(/^File:/,'').replace(/_/g,' '); image.loading='lazy'; panel.append(image);
        const credit=document.createElement('p');credit.className='country-credit'; const author=cleanText(meta.Artist?.value) || 'Wikimedia Commons';const license=cleanText(meta.LicenseShortName?.value);credit.append(document.createTextNode(`Reference image: ${image.alt} · ${author} · `),safeLink(`${license} / source`,info.descriptionurl));panel.append(credit);}
    }
    if(curated?.description){const description=document.createElement('p');description.className='country-description';description.textContent=curated.description;panel.append(description);}
    else if(result[0].status==='fulfilled' && result[0].value?.extract){ const info=result[0].value; const description=document.createElement('p'); description.className='country-description'; const sentences=info.extract.match(/[^.!?]+[.!?]+(?:["”']+)?|[^.!?]+$/g)?.map(s=>s.trim()) || [info.extract];description.textContent=capital ? `${sentences[0]} Its capital is ${capital.capital}.` : sentences.slice(0,2).join(' '); panel.append(description); const attribution=document.createElement('p');attribution.className='country-credit';attribution.append('Description: ',safeLink('Wikipedia',info.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(title)}`),' · ',safeLink('CC BY-SA', 'https://creativecommons.org/licenses/by-sa/4.0/'));panel.append(attribution); }
    else { const message=document.createElement('p');message.className='country-description';message.textContent='Country details are temporarily unavailable.';panel.append(message); }
    { const note=document.createElement('p');note.className='country-personal-note';
      if(curated?.comment)note.textContent=curated.comment;
      else {const sentences=[`I’d love to learn more about ${displayName} and the places that give it a sense of identity.`,`I’m drawn to the idea of discovering its landscapes, exploring its neighborhoods, and noticing the everyday details that make a place memorable.`,`I’d be curious to learn about the food, the local rhythm, and the places people return to.`,`It’s a reminder of how much there is still to discover.`];const count=s=>(s.trim().match(/\S+/g)||[]).length;const base=count(panel.querySelector('.country-description')?.textContent||'');const choices=[];for(let mask=1;mask<1<<sentences.length;mask++){const chosen=sentences.filter((_,i)=>mask&(1<<i));if(chosen.length<2)continue;const text=chosen.join(' '),total=base+count(text);choices.push({text,total});}choices.sort((a,b)=>Math.abs(75-a.total)-Math.abs(75-b.total));note.textContent=choices[0].text;}
      panel.append(note); }
  }
  const drag = d3.drag().on('start', () => { dragging = true; setName(''); }).on('drag', event => {
    const rotation = projection.rotate(); projection.rotate([rotation[0] + event.dx * .35, Math.max(-90, Math.min(90, rotation[1] - event.dy * .35)), rotation[2]]); redraw();
  }).on('end', () => { dragging = false; lastTime = 0; });
  svg.call(drag).on('mouseenter', () => { hovering = true; }).on('mouseleave', () => { hovering = false; lastTime = 0; setName(''); }).on('focus', () => { focused = true; }).on('blur', () => { focused = false; lastTime = 0; }).on('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      const r = projection.rotate(); const current = features.find(f => d3.geoContains(f, [-r[0], -r[1]]));
      if (current) { event.preventDefault(); showCountry(current); }
      return;
    }
    const moves = { ArrowLeft: [-8,0], ArrowRight: [8,0], ArrowUp: [0,8], ArrowDown: [0,-8] }; if (!moves[event.key]) return;
    event.preventDefault(); const [dx,dy] = moves[event.key], r = projection.rotate(); projection.rotate([r[0]+dx,Math.max(-90,Math.min(90,r[1]+dy)),r[2]]); redraw();
    const next = projection.rotate(); const current = features.find(f => d3.geoContains(f, [-next[0], -next[1]])); setName(current?.properties.name || 'Ocean');
  });
  d3.timer(time => { if (!lastTime) { lastTime = time; return; } const delta = Math.min(time - lastTime, 50); lastTime = time; if (!countries || hovering || dragging || focused || reducedMotion.matches || document.hidden) return; const r = projection.rotate(); projection.rotate([r[0] + delta * .004, r[1], r[2]]); redraw(); });
  Promise.all([d3.json('assets/world-countries-110m.json'),d3.json('assets/visited-countries.json'),d3.json('assets/world-capitals.json'),d3.json('assets/country-landmarks.json')]).then(([world,config,capitalData,landmarkData]) => {
    landmarks = landmarkData; const visited = new Set(config.visited.map(String)); capitals = new Map(capitalData.map(c=>[String(c.id),c]));
    const original = topojson.feature(world,world.objects.countries).features.map(feature => feature.id == null ? { ...feature, id: `region:${feature.properties.name}` } : feature); features = original;
    const parts = original.flatMap(feature => {
      if (String(feature.id) !== '840' || feature.geometry.type !== 'MultiPolygon') return [feature];
      const alaska = [], other = []; feature.geometry.coordinates.forEach(polygon => (polygon[0].every(point => point[1] > 50) ? alaska : other).push(polygon));
      return [{ ...feature, geometry: { type: 'MultiPolygon', coordinates: other } },{ ...feature, properties: { ...feature.properties, region: 'Alaska' }, geometry: { type: 'MultiPolygon', coordinates: alaska } }];
    });
    const excluded = new Set(config.unvisitedRegions || []);
    countries=svg.append('g').selectAll('path').data(parts).join('path').attr('class','globe-land').classed('visited',d=>!excluded.has(d.properties.region)&&(visited.has(String(d.id))||visited.has(d.properties.name))).attr('d',path)
      .on('mouseenter',function(event,d){d3.select(this).classed('is-hovered',true);const c=capitals.get(String(d.id));setName(c?`${d.properties.name} · ${c.capital}`:d.properties.name);})
      .on('mouseleave',function(){d3.select(this).classed('is-hovered',false);setName('');})
      .on('click',(event,d)=>{event.stopPropagation();showCountry(d);});
    const labelData=original.map(f=>{const c=capitals.get(String(f.id));if(!c)return null;return {...c,displayName:f.properties.name,visited:visited.has(String(f.id))};}).filter(Boolean).sort((a,b)=>Number(b.visited)-Number(a.visited));
    labelLayer=svg.append('g').attr('aria-hidden','true').attr('class','globe-labels');
    const labels=labelLayer.selectAll('g.capital-label').data(labelData).join('g').attr('class','capital-label');
    labels.append('circle').attr('r',1.4);labels.append('text').attr('y',-3).attr('class','globe-country-label').text(d=>d.displayName);labels.append('text').attr('y',6).attr('class','globe-capital-label').text(d=>d.capital);
    redraw();
  }).catch(()=>{document.querySelector('#globe-error').hidden=false;});
})();
