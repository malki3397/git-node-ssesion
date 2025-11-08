const express=require("express")
const router=express.Router()
const verifyJWT=require("../middleware/verifyJWT")
const carsController=require("../controllers/carsController")
//router.use(verifyJWT)
router.get("/get-cars",carsController.getAllCars)
router.post("/add-car",carsController.addCar)
router.get("/get-car/:id",carsController.getCarById)
router.put("/update-car",carsController.updateCar)
router.delete("/delete-car/:id",carsController.deleteCar)
module.exports=router


