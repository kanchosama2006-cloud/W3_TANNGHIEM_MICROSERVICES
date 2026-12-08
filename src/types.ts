export type Role = 'tenant' | 'owner' | 'admin';
export type ListingStatus = 'draft' | 'pending' | 'approved' | 'rejected' | 'hidden';
export interface Room { id: string; title: string; area: string; street: string; price: number; size: number; type: string; image: string; images: string[]; amenities: string[]; available: boolean; status: ListingStatus; ownerId: string; description: string; deposit: number; electric: number; water: number; parking: number; created: string; reason?: string; }
export interface Appointment { id: string; roomId: string; tenantName: string; tenantEmail: string; date: string; time: string; note: string; status: 'pending' | 'confirmed' | 'rejected' | 'cancelled'; reason?: string; }
export interface Notice { id: string; title: string; text: string; read: boolean; }
export interface DemoUser { id: string; name: string; email: string; role: Role; active: boolean; }
export interface Profile { name: string; email: string; phone: string; bio: string; }
export type Scenario = 'normal' | 'loading' | 'empty' | 'error' | 'expired' | 'forbidden' | 'rate';
