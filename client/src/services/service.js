import api from "./api";
export const getAllBooks = async ()=>{
    try{
        const response = await api.get('/books');
        return response.data;
    }catch(err){
        console.error("Error in fetching books:",err)
        throw err;
    }
};