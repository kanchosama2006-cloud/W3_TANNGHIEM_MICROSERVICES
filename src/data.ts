import type { Room, Appointment, Notice, DemoUser } from './types';
export const areas = ['Thủ Đức','Bình Thạnh','Tân Bình','Gò Vấp','Phú Nhuận','Tân Phú'];
export const amenityOptions = ['Máy lạnh','Có gác','Nội thất','Ban công','Bếp riêng','Cho nuôi thú cưng','Chỗ để xe','Giờ giấc tự do'];
const titles = ['Studio ngập nắng, có ban công riêng','Một góc nhỏ bình yên giữa phố','Phòng có gác, đủ chỗ cho hai người','Căn phòng xanh cạnh khung cửa sổ','Studio ấm áp, sẵn sàng dọn vào','Phòng xinh với bếp riêng tiện nghi','Gác nhỏ, khoảng trời riêng','Một nơi ở mới, một khởi đầu vui','Studio thoáng sáng gần trường','Góc học tập bên ô cửa đầy nắng','Phòng rộng cùng ban công cây xanh','Nhà nhỏ với nội thất gỗ ấm','Studio yên tĩnh trong hẻm xanh','Phòng gác lửng cho người đi làm','Căn phòng vừa vặn ngân sách','Nơi để trở về sau một ngày dài','Studio thoáng sáng đang chờ duyệt','Phòng có gác gần công viên','Góc nhỏ đang hoàn thiện','Studio cần bổ sung hình ảnh'];
export const initialRooms: Room[] = titles.map((title,i)=>({
 id:`room-${i+1}`, title, area:areas[i%6],street:['Đường số 8','Đường D5','Đường Cộng Hòa','Đường Lê Đức Thọ','Đường Hoa Lan','Đường Tân Sơn Nhì'][i%6],
 price:[3800000,3200000,2800000,4500000,5200000,3500000,2600000,4200000,3900000,3100000,4800000,5500000,3600000,2900000,2400000,4100000,3700000,3300000,2700000,4600000][i],
 size:[28,24,22,32,36,26,20,30,28,24,34,38,25,23,19,29,26,25,22,32][i],type:title.toLowerCase().includes('studio')?'Studio':title.toLowerCase().includes('gác')?'Phòng có gác':'Phòng trọ',
 image:`/images/room-${i%8+1}.jpg`,images:[`/images/room-${i%8+1}.jpg`,`/images/room-${(i+2)%8+1}.jpg`,`/images/room-${(i+4)%8+1}.jpg`],
 amenities: i%3===0?['Máy lạnh','Nội thất','Ban công','Bếp riêng','Giờ giấc tự do']:i%3===1?['Máy lạnh','Chỗ để xe','Giờ giấc tự do','Cho nuôi thú cưng']:['Có gác','Bếp riêng','Chỗ để xe','Giờ giấc tự do'],
 available:![6,13].includes(i), status:i<16?'approved':i===16||i===17?'pending':i===18?'draft':'rejected',ownerId:i<4||i>=16?'owner-1':`owner-${i%3+1}`,
 description:'Một căn phòng nhỏ nhưng đủ đầy: ánh sáng tự nhiên bên cửa sổ, không gian sạch sẽ và góc bếp để tự nấu những món mình thích. Nằm trong hẻm yên tĩnh, thuận tiện đi học và đi làm. Phù hợp cho một đến hai người đang tìm một nơi ở lâu dài, thoải mái như ở nhà.',
 deposit:[3800000,3200000,2800000,4500000,5200000,3500000,2600000,4200000,3900000,3100000,4800000,5500000,3600000,2900000,2400000,4100000,3700000,3300000,2700000,4600000][i],electric:3500,water:100000,parking:100000,created:`2026-12-${String(Math.max(1,8-i%8)).padStart(2,'0')}`,reason:i===19?'Vui lòng bổ sung ảnh khu vực bếp và thông tin phí dịch vụ.':undefined
}));
export const initialAppointments: Appointment[] = [
 {id:'visit-1',roomId:'room-1',tenantName:'Nguyễn Thùy Linh',tenantEmail:'linh@example.com',date:'2026-12-12',time:'09:00',note:'Mình muốn xem phòng cùng một người bạn.',status:'pending'},
 {id:'visit-2',roomId:'room-2',tenantName:'Nguyễn Thùy Linh',tenantEmail:'linh@example.com',date:'2026-12-13',time:'14:00',note:'Mình có thể chuyển vào từ đầu tháng sau.',status:'confirmed'},
 {id:'visit-3',roomId:'room-3',tenantName:'Trần Minh Anh',tenantEmail:'anh@example.com',date:'2026-12-14',time:'10:30',note:'Mình cần phòng cho hai người.',status:'pending'},
 {id:'visit-4',roomId:'room-4',tenantName:'Lê Hoàng Nam',tenantEmail:'nam@example.com',date:'2026-12-10',time:'16:00',note:'',status:'cancelled'}
];
export const initialNotices: Notice[] = [{id:'notice-1',title:'Chào bạn, Hiên Nhà đây!',text:'Lưu những căn phòng bạn thích và đặt lịch để tìm chốn về của riêng mình.',read:false},{id:'notice-2',title:'Lịch xem phòng đã được xác nhận',text:'Bạn có lịch hẹn xem “Một góc nhỏ bình yên giữa phố” lúc 14:00 ngày 13/12/2026.',read:false}];
export const initialUsers: DemoUser[]=[{id:'tenant-1',name:'Nguyễn Thùy Linh',email:'linh@example.com',role:'tenant',active:true},{id:'owner-1',name:'Trần Thanh An',email:'an@example.com',role:'owner',active:true},{id:'owner-2',name:'Phạm Thu Hà',email:'ha@example.com',role:'owner',active:true},{id:'tenant-2',name:'Trần Minh Anh',email:'anh@example.com',role:'tenant',active:true},{id:'admin-1',name:'Quản trị Hiên Nhà',email:'admin@example.com',role:'admin',active:true},{id:'tenant-3',name:'Lê Hoàng Nam',email:'nam@example.com',role:'tenant',active:false}];
