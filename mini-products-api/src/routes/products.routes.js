import { Router } from "express";
import * as productsController from "../controllers/productsController.js";
import { isAdmin } from "../middlewares/middlewaresAuth.js";

const router=Router()

router.get('/',productsController.getAll)

router.post('/',isAdmin , productsController.create)

router.get('/:id',productsController.getOne)

router.patch('/:id',productsController.upDate)

router.delete('/:id',productsController.delet)

export default router 



//AFFICHE TOUS LES PRODUITS
// router.get("/", recuperation)


// AJOUT DU PRODUITS


///LE BONUS 
//router.get("/stats", bonus)


// //ROUTE DYNAMIQUE
// router.get("/:id",ProduitById)

// // MODIFICATION 
// router.put("/:id",modification)

// //LA SUPPRESION
// router.delete("/:id",suppresion)


