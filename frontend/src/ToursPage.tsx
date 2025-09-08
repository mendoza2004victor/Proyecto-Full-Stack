import React, { useEffect, useState } from 'react';
import api from './api';

export default function ToursPage(){
  const [tours,setTours] = useState<any[]>([]);
  useEffect(()=>{ api.get('/tours').then(r=>setTours(r.data)); },[]);
  return <div>
    <h2>Tours</h2>
    <ul>
      {tours.map(t=> <li key={t.id}>{t.nombre} - {t.destino}</li>)}
    </ul>
  </div>
}
