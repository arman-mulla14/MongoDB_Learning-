use ('ecommerce');



db.products.updateMany(
{
category: "Electronics"
},
{
    $set : { price : 100, stock : 10 }
},
{
    $push : {
        tags: "GEN_1"
    }
}

);