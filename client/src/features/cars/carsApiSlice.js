
//import { addCar, deleteCar, getCarById, updateCar } from "../../../../server/controllers/carsController"
import apiSlice from "../../app/apiSlice"
const carsApiSlice = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getAllCars: build.query({
            query: () => ({
                url: "/api/cars/get-cars",
                method: "GET",
            }),
            providesTags:["/api/cars/get-cars"]
        }),
        addCar: build.mutation({
            query: (carData) => ({
                url: "/api/cars/add-car",
                method: "POST",
                body: carData
            }),
            invalidatesTags:["/api/cars/get-cars"]
        }),
        getCarById: build.query({
            query: (carId) => ({
                url: `/api/cars/get-car/${carId}`,
                method: "Get",
                //body: carData
            }),
            //invalidatesTags:["/api/cars"]
        }),
        deleteCar: build.mutation({
            query: (id) => ({
                url: `/api/cars/delete-car/${id}`,
                method: "DELETE",
                body: id
            }),
            invalidatesTags:["/api/cars/get-cars"]
        }),
        updateCar: build.mutation({
            query: (id) => ({
                url: "/api/cars/update-car",
                method: "PUT",
                body: id
            }),
            invalidatesTags:["/api/cars/get-cars"]
        })
    })
})
export const { useGetAllCarsQuery,useAddCarMutation,useDeleteCarMutation,useUpdateCarMutation,useGetCarByIdQuery } =carsApiSlice
    


