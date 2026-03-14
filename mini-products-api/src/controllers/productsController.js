// import  products  from "../data/products.js";
// import path from "path"
// import fs from 'fs'

// const filePath = path.resolve("data/products.js")


// //fs ajout 
// const addPro =()=>{
//     const fileContent = ` let products= ${JSON.stringify(products,null,2)};export default products;`
//     fs.writeFileSync(`./src/data/products.js`,fileContent,'utf-8')
//     // return await fs.writeFile(`./src/data/products.js`,JSON.stringify(products,null,2))
// }
 
// export const recuperation = (req, res) => {
//     let { search, page, limit, category } = req.query;

//     // Filtrage par search et category
//     let filteredProducts = products.filter(product => {
//         if (search && !product.name.toLowerCase().includes(search.toLowerCase())) {
//             return false;
//         }
//         if (category && !product.category.toLowerCase().includes(category.toLowerCase())) {
//             return false;
//         }
//         return true;
//     });

//     // Si pas de page ou limit, renvoyer tous les produits filtrés
//     if (!page || !limit) {
//         return res.json({
//             total: filteredProducts.length,
//             data: filteredProducts
//         });
//     }

//     // Pagination
//     page = parseInt(page);
//     limit = parseInt(limit);

//     if (page < 1 || limit < 1) {
//         return res.status(400).json({ error: "mauvaise requête" });
//     }

//     const start = limit * (page - 1);
//     const end = start + limit;

//     res.json({
//         page,
//         limit,
//         total: filteredProducts.length,
//         data: filteredProducts.slice(start, end)
//     });
// };


// //fonction d'ajout des produits 
// export  const add= (req, res)=>{
//     let {name, price, category}= req.body

//     if(!name || !price || !category){
//         return res.status(400).json({
//             error:"tous les champs sont obligatoires"
//         })
//     }
//     const newId =products.length>0? products[products.length-1].id+1 :1

//     const newProduct={
//         id:newId,
//         name,
//         price:Number(price),
//         category
//     }
//     products.push(newProduct)
//     addPro()

//     res.status(201).json(newProduct)
// }

// export  const bonus= (req, res) => {
//     const totalProduct = products.length
//     const prodParCategory = {};
//     for (let prod of products) {
//         const category = prod.category
//         if (prodParCategory[category]) {
//             prodParCategory[category]++
//         } else { prodParCategory[category] = 1 }
//     }
//     res.status(200).json({
//         total: totalProduct,
//         byCategory: prodParCategory
//     })
// }

// export  const ProduitById =  (req, res) => {
//     const id = req.params.id;
//     const product = products.find(n => n.id === Number(id))
//     if (!product) {
//         res.status(404).json({ message: `aucune id ne correspond ${id}` });
//     }
//     res.status(200).json({ message: `success`, data: product })
// }

// export  const modification =  (req, res)=>{
//     try {
//          const id= Number(req.params.id)
//     const productId=products.find(p=>p.id===id)

//     if(!productId){
//         return res.status(404).json({
//             error: `Produit avec id ${id} introuvé`
//         })
//     }

//     const { name, price, category}= req.body

//     if(name !== undefined) productId.name=name

//     if(price !== undefined){
//          if (Number(price) <= 0) {
//         return res.status(400).json({
//             error: "Le prix doit être supérieur à 0" })
//     }
//   productId.price= Number(price)
//     } 

//     if(category !== undefined) productId.category=category

//     addPro()

//     res.status(200).json({
//         message: "Produit modifié avec succès",
//         data: productId
//     })
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({
//             error: "Erreur serveur"})
//     }
   
// }
// //fonction de suppresion des produit 
// export  const suppresion =  (req, res) => {
//     try {
//         const id = Number(req.params.id)
//     const index = products.findIndex(p => p.id === id)

//     if (index === -1) {
//         return res.status(404).json({
//             error: `Produit avec id ${id} introuvable`
//         })
//     }   
//     const deletedProduct = products.splice(index, 1)

//    fs.writeFileSync(filePath, JSON.stringify(products, null, 2))
   
//         res.status(200).json({
//         message: "Produit supprimé avec succès",
//         data: deletedProduct[0]
//     })
//     } catch (error) {
//         console.error(error);
        
//          res.status(500).json({
//             error: "Erreur serveur"
//         })
//     }

    

// }

import mongoose from "mongoose"
import {createProduct, getAllProducts, getArticleById, updateArticleById ,deleteArticleById} from "../services/products.service.js"


function isValidObjectId(id){
    return mongoose.Types.ObjectId.isValid(id)
}

export async function  create(req, res, next) {

    try {
        const product= await createProduct(req.body)
        return res.status(201).json({
            data:product
        })
    } catch (error) {
        return next (error)
    }
    
}

export async function getOne(req, res, next){
    const {id}=req.params

    try {
        if(!isValidObjectId(id)){
            return res.status(400).json({
                error: {
                    message:"Invalid id"
                }
            })
        }

       const product = await getArticleById(id)

          if (!product) {
            return res.status(404).json({
                error: {
                    message: "Product not Found"
                }
            })
        }

        return res.status(200).json({
            data: product
        })
        
    } catch (error) {
        return next(error)
    }
}

export async function getAll(req, res, next) {
    try {
        const {page, limit , search}= req.query
        const resultat = await getAllProducts({page, limit , search})

         res.status(200).json({
            data: resultat.items,
            meta:resultat.meta
        })
    } catch (error) {
        return next(error)
    }
}

export async function upDate(req, res, next) {

    try {
        const { id } = req.params;
        if (!isValidObjectId(id))
            return res.status(400).json({
                error: {
                    message: "Invalid id"
                }
            })

        const product = await updateArticleById(id,req.body)
        // console.log(article)

        if (!product) {
            return res.status(404).json({
                error: {
                    message: "Product not Found"
                }
            })
        }

        return res.status(200).json({
            message: "product modifier avec success"
        })

    } catch (error) {
        return next(error)
    }
}

export async function delet(req, res, next){
    const { id } = req.params;

    try {
        if (!isValidObjectId(id))
            return res.status(400).json({
                error: {
                    message: "Invalid id"
                }
            })

        const article = await deleteArticleById(id)

        if (!article) {
            return res.status(404).json({
                error: {
                    message: "product not Found"
                }
            })
        }

        return res.status(200).json({
            message: "product supprimé"
        })

    } catch (error) {
        return next(error)
    }
}