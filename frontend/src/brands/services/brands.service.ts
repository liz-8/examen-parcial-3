import { client as api } from "../../conf/axios"
import type { BrandsResponse } from "../types/Brand";

export const getBrands = async ({page=1, limit=10}) =>{
    try {
       const response = await api.get<BrandsResponse>('/brands', {params:{page, limit}});
       if (response.status !==200) {
         return null;
       }
       return response.data;
    } catch (error) {
        console.log(error);
        return null;
    }
}
