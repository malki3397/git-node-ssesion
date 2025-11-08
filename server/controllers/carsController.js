const Car = require("../models/Cars")

//שליפת כל הרכבים
const getAllCars = async (req, res) => {
    const cars = await Car.find()
    if (!cars)
        return res.status(500).json({ message: "cars not found" })
    res.json(cars)



}

//הוספת רכב
const addCar = async (req, res) => {
    const { model, modelYear, color, price, capacity, topSpeed, chargingTime, img } = req.body
    if (!model || !modelYear || !color || !price || !capacity || !topSpeed || !chargingTime || !img)
        return res.status(400).json({ message: 'all fields are required' })
    const duplicate = await Car.findOne({ model }).lean()
    if (duplicate) {
        return res.status(409).json({ message: 'duplicate car' })
    }
    const newCar = await Car.create({ model, modelYear, color, price, capacity, topSpeed, chargingTime, img })
    
        return res.status(201).json(newCar)
}

//רכב אחד
const getCarById = async (req, res) => {
    const {id} = req.params
    const car = await Car.findById(id)
    if (!car)
        return res.status(400).json({ message: 'car not found' })
    res.json(car)
}

const updateCar = async (req, res) => {
    const { _id, model, modelYear, color, price, capacity, topSpeed, chargingTime, img } = req.body
    if (!_id)
        return res.status(400).json({ message: 'id is required' })
    const car = await Car.findById(_id)
    if (!car)
        return res.status(400).json({ message: 'car not found' })
    car.model = model
    car.modelYear = modelYear
    car.color = color
    car.price = price
    car.capacity = capacity
    car.topSpeed = topSpeed
    car.chargingTime = chargingTime
    car.img = img
    const updateCar = await car.save()
    res.json(updateCar)
}
//מחיקה
const deleteCar = async (req, res) => {
    const { id } = req.params
    if (!id)
        return res.status(400).json({ message: 'id is required' })
    const deletedCar = await Car.findById(id)
    if (!deletedCar)
        return res.status(404).json({ message: 'cor not found' })
    const result = await deletedCar.deleteOne()
    res.json(result)
}


module.exports = { getAllCars, addCar, getCarById, updateCar, deleteCar }