import Product from "../models/Products.js"

export async function createProduct(product) {
    return Product.create(product)
}

export async function getArticleById(id) {
        return Product.findById(id)
}

export async function getAllProducts({page=1,limit=10,search}) {

    const safePage = Math.max(Number(page)|| 1,1)
    const safeLimit = Math.min(Math.max(Number(limit)||
10,1),50 )
const filter={}
if(search){
    filter.title={ $regex:search, $options:"i"}
}
   const [items, total] = await Promise.all([
                Product.find(filter)
                        .sort({ createAt: -1 })
                        .skip((safePage - 1) * safeLimit)
                        .limit(safeLimit),
                Product.countDocuments(filter)
        ]);
    return  {
        items,
        meta:{
            page:safePage,limit:safeLimit,total
        }
    }
}

export async function updateArticleById(id, payload) {
        return Product.findByIdAndUpdate(id, payload, {
                returnDocument: "after",
                runValidators: true
        })
}

export async function deleteArticleById(id) {
        return Product.findByIdAndDelete(id)
}