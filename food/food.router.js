const express = require('express');
const router = express.Router();

const foods= [
    { id: 1, name: 'Pizza' },
    { id: 2, name: 'Burger' },
    { id: 3, name: 'Pasta' },
];

// router.get('/foods', (req, res) => {
//     res.send('List of all foods');
   
// }   );

router.post('/foods', (req, res) => {
    // res.send('Add a new food item');
    const newFood = req.body;
    console.log(newFood);
    foods.push(newFood);
    res.status(201).json(newFood);
}   );

router.put('/foods',(req,res) => {
    const {id} = req.params;// get id from url
    const body = req.body;//get updated data from body
    console.log(`Update food item with id ${id}`);
    const food = foods.find(f => f.id === parseInt(id));// find food item by id
    if(!food){
        return res.status(404).send('Food item not found');
    }
    if(body.name){
        food.name = body.name;// update food name
    }
    if(body.menu){
        food.menu = body.menu;// update food menu
    }
    if(body.price){
        food.price = body.price;// update food price
    }
    return res.status(200).json(food);
}   );

router.delete('/foods', (req, res) => {
    const{id} = req.params;// get id from url
    const foodIndex = foods.findIndex(f => f.id === parseInt(id));// find food item by id   
    if(!foodIndex){
        return res.status(404).send('Food item not found');
    }
    foods = foods.filter(f => f.id !== parseInt(id));// delete food item
    return res.status(200).json({message: 'Food item deleted successfully'});
    
}   );

//get a single food item by id 
router.get('/foods/:id', (req, res) => {
    // Extract food id from request parameters
    const foodId = req.params.id;
    // Find the food item with the matching id
    const food = foods.find(f => f.id === parseInt(foodId));
    if (food) {
         return res.json(food);
    } else {
        res.status(404).send('Food item not found');
    }
   
})

//get all food items in the query string
router.get('/foods', (req, res) => {
    // Extract query parameters
    const queryParams = req.query;
    console.log(queryParams);
    //ids can be passed as comma separated values
    if (queryParams.ids) {
        const ids = queryParams.ids.split(',').map(id => parseInt(id));
        const filteredFoods = foods.filter(f => ids.includes(f.id));
        return res.json(filteredFoods);
    }
    res.json(foods);
    

});
module.exports = router;