import { createContext, useContext, useEffect, useState } from 'react';
import type {Dispatch,SetStateAction,ReactNode} from 'react';
import { initialRooms, initialAppointments, initialNotices, initialUsers } from './data';
import type {Room,Appointment,Notice,DemoUser,Role,Profile,Scenario} from './types';
type Setter<T>=Dispatch<SetStateAction<T>>;
type Toast={id:number;text:string;type:'success'|'error'|'info'};
interface AppState {rooms:Room[];setRooms:Setter<Room[]>;appointments:Appointment[];setAppointments:Setter<Appointment[]>;notices:Notice[];setNotices:Setter<Notice[]>;users:DemoUser[];setUsers:Setter<DemoUser[]>;role:Role|null;login:(role:Role,remember?:boolean)=>void;logout:()=>void;profile:Profile;setProfile:Setter<Profile>;favorites:string[];toggleFavorite:(room:Room)=>void;notify:(text:string,type?:Toast['type'])=>void;toasts:Toast[];dismissToast:(id:number)=>void;scenario:Scenario;setScenario:Setter<Scenario>;resetDemo:()=>void;}
function read<T>(key:string,fallback:T):T{try{const raw=localStorage.getItem('hien-'+key);return raw?JSON.parse(raw):fallback}catch{return fallback}}
function persistent<T>(key:string,fallback:T):[T,Setter<T>]{const [value,set]=useState<T>(()=>read(key,fallback));useEffect(()=>{try{localStorage.setItem('hien-'+key,JSON.stringify(value))}catch{/* Storage may be disabled. */}},[key,value]);return[value,set]}
const Context=createContext<AppState|null>(null);
export function AppProvider({children}:{children:ReactNode}){
 const [rooms,setRooms]=persistent('rooms-v1',initialRooms),[appointments,setAppointments]=persistent('visits-v1',initialAppointments),[notices,setNotices]=persistent('notices-v1',initialNotices),[users,setUsers]=persistent('users-v1',initialUsers);
 const [favorites,setFavorites]=persistent<string[]>('favorites-v1',[]),[profile,setProfile]=persistent<Profile>('profile-v1',{name:'Nguyễn Thùy Linh',email:'linh@example.com',phone:'',bio:'Đang tìm một căn phòng nhỏ, có thật nhiều ánh sáng.'});
 const [role,setRole]=useState<Role|null>(()=>{try{return JSON.parse(sessionStorage.getItem('hien-role')||localStorage.getItem('hien-remember-role')||'null')}catch{return null}}),[scenario,setScenario]=useState<Scenario>('normal'),[toasts,setToasts]=useState<Toast[]>([]);
 function notify(text:string,type:Toast['type']='success'){const id=Date.now()+Math.random();setToasts(t=>[...t.slice(-2),{id,text,type}]);setTimeout(()=>setToasts(t=>t.filter(x=>x.id!==id)),5000);}
 function login(next:Role,remember=false){setRole(next);sessionStorage.setItem('hien-role',JSON.stringify(next));if(remember)localStorage.setItem('hien-remember-role',JSON.stringify(next));else localStorage.removeItem('hien-remember-role');setScenario('normal');const pending=sessionStorage.getItem('hien-pending-favorite');if(pending&&next==='tenant'){setFavorites(f=>f.includes(pending)?f:[...f,pending]);sessionStorage.removeItem('hien-pending-favorite');}notify(next==='admin'?'Đang trải nghiệm với vai trò quản trị viên.':next==='owner'?'Chào chủ nhà, chúc bạn một ngày tốt lành!':'Chào bạn, mừng bạn về Hiên Nhà.');}
 function logout(){setRole(null);sessionStorage.removeItem('hien-role');localStorage.removeItem('hien-remember-role');notify('Bạn đã rời phiên trải nghiệm.','info');}
 function toggleFavorite(room:Room){if(!role){sessionStorage.setItem('hien-pending-favorite',room.id);sessionStorage.setItem('hien-return','/tenant/saved');location.hash='/login';return;}const has=favorites.includes(room.id);setFavorites(f=>has?f.filter(x=>x!==room.id):[...f,room.id]);notify(has?'Đã bỏ lưu phòng.':'Đã cất căn phòng vào danh sách yêu thích.');}
 function resetDemo(){setRooms(initialRooms);setAppointments(initialAppointments);setNotices(initialNotices);setUsers(initialUsers);setFavorites([]);setScenario('normal');notify('Đã khôi phục dữ liệu mẫu ban đầu.');}
 return <Context.Provider value={{rooms,setRooms,appointments,setAppointments,notices,setNotices,users,setUsers,role,login,logout,profile,setProfile,favorites,toggleFavorite,notify,toasts,dismissToast:id=>setToasts(t=>t.filter(x=>x.id!==id)),scenario,setScenario,resetDemo}}>{children}</Context.Provider>
}
export function useApp(){const value=useContext(Context);if(!value)throw new Error('AppProvider missing');return value;}
