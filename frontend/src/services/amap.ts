
// utils/amapCore.ts
import AMapLoader from '@amap/amap-jsapi-loader';


let loadPromise: Promise<any> | null = null;

export function getAMap() {
    if (loadPromise) return loadPromise; // 已缓存直接返回

    loadPromise = AMapLoader.load({
        key: process.env.REACT_APP_AMAP_KEY || '',
        version: '2.0',
        plugins: ['AMap.Marker', 'AMap.Polyline', 'AMap.InfoWindow']
    });

    return loadPromise;
}