// One integration boundary for a future Gateway. No network requests in this prototype.
export const clientConfig={baseURL:'/api',mode:'mock' as const};
export async function simulateRequest<T>(result:T,fail=false):Promise<T>{await new Promise(resolve=>setTimeout(resolve,450));if(fail)throw new Error('Không thể hoàn tất lúc này. Vui lòng thử lại.');return result;}
