import {useEffect,useState} from 'react';
export function navigate(path:string) {const next='#'+(path.startsWith('/')?path:'/'+path); if(location.hash===next)window.dispatchEvent(new HashChangeEvent('hashchange'));else location.hash=next;}
export function useRoute(){const [route,setRoute]=useState(location.hash.slice(1)||'/');useEffect(()=>{const handler=()=>{setRoute(location.hash.slice(1)||'/');window.scrollTo({top:0,behavior:'instant'});};window.addEventListener('hashchange',handler);return()=>window.removeEventListener('hashchange',handler);},[]);return route;}
