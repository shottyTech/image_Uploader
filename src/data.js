import axios from 'axios'
import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query'


const API_URL = await axios.get('http://localhost:5500/api/images')
 const queryClient = useQueryClient()

export const useUploadImages = ()=>{
   return useMutation({
     mutationFn: async(formData)=>{
        const {data} = await axios.post(API_URL,formData,{
        headers:{
            'Content-Type':'multipart/form-data'
        },
        onSuccess:()=>{
            queryClient.inverlidateQueries(['images'])
        }
        })
        return data
     }
   })
}

export const useFetchImages =()=>{
   return useQuery({
        queryKey:['images'],
        queryFn: async()=>{
            const {data} = await axios.get(API_URL)
            return data
        }
    })
    
}