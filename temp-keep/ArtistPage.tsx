//delate product and product image in cloudinary
export const deleteProduct = async (req: Request, res: Response, next) => {

  try {
     const product = await Product.findById(req.params.id);
     //retrieve current umage ID
     const imgId = product.image.public_id;
     await cloudinary.v2.uploader.destroy(imgId)
     const rmProduct = await Product.findByIdAndDelete(req.params.id);

     res.status(201).json({
success: true,
message: 'Product deleted successfully',
    })
  }
}

//---------------------------------------------------------------


import {Router} from 'express';
import {createProduct, displayProduct, deleteProduct} from '../controllers/productController';
import {isAuthenticated, isAdmin} from '../middleware/authMiddleware';

router.post('/product/create', isAuthenticated, isAdmin, createProduct);
router.get('/product/all', displayProduct);
router.delete('/product/delete/:id', isAuthenticated, isAdmin, deleteProduct);