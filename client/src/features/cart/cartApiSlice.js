import apiSlice  from "../../app/apiSlice"


const cartApiSlice= apiSlice.injectEndpoints({
    endpoints:(build)=>({
        getCart:build.query({
            query:()=>({
                url:"api/cart/get-cart",
                method:"GET"
            }),
            providesTags:["api/cart/get-cart"]
        }),
        add:build.mutation({
            query:(newItem)=>({
                url:"api/cart/add",
                method:"POST",
                body:newItem
            }),
            invalidatesTags:["api/cart/get-cart"]
        }),
        delete:build.mutation({
            query:(id)=>({
                url:`api/cart/delete/${id}`,
                method:"DELETE",
                body:id
            }),
            invalidatesTags:["api/cart/get-cart"]
        }),
        getProduct:build.query({
            query:(id)=>({
                url:`api/cart/${id}`,
                method:"GET"
            }),
            //providesTags:["api/cart/get-cart"]
        })
    }),
})

export const {useGetCartQuery,useAddMutation,useDeleteMutation,useGetProductQuery}=cartApiSlice