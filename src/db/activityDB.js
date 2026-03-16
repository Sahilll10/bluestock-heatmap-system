import {openDB} from "idb"

export const dbPromise=openDB("heatmapDB",1,{
upgrade(db){
db.createObjectStore("dailyActivity",{keyPath:"date"})
}
})

export async function saveActivity(data){
const db=await dbPromise
return db.put("dailyActivity",data)
}

export async function getActivity(){
const db=await dbPromise
return db.getAll("dailyActivity")
}