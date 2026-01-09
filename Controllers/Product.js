const Product = require("../Model/Product");
const { uploadFile } = require("../Utils/Upload");

/* =========================
   CREATE PRODUCT (ADMIN)
========================= */
exports.createProduct = async (req, res) => {
  try {
    console.log('🔧 Backend: Creating product...');
    console.log('Request body:', req.body);
    console.log('Request file:', req.file);
    console.log('Request user:', req.user);
    
    const { title, price, description } = req.body;

    // ✅ required fields validation
    if (!title || price === undefined || !description) {
      return res.status(400).json({
        success: false,
        message: "Title, price and description are required",
      });
    }

    // ✅ price validation (no minus / zero)
    if (price <= 0) {
      return res.status(400).json({
        success: false,
        message: "Price must be greater than 0",
      });
    }

    // ✅ image upload check
    let imageUrl;
    if (req.file?.buffer) {
      console.log('📸 Processing image...');
      imageUrl = await uploadFile(req.file.buffer);
      console.log('✅ Image uploaded:', imageUrl);
    } else {
      console.log('❌ No image provided');
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

    // Create product with or without user ID
    const productData = {
      title,
      price,
      description,
      image: imageUrl,
    };
    
    // Add userId if user is authenticated
    if (req.user && req.user._id) {
      productData.userId = req.user._id;
      console.log('👤 Adding user ID:', req.user._id);
    } else {
      console.log('⚠️ No user authentication, creating product without user ID');
    }

    console.log('💾 Creating product with data:', productData);
    const product = await Product.create(productData);

    const populatedProduct = await Product.findById(product._id)
      .populate("userId", "_id firstName");

    console.log('✅ Product created successfully:', populatedProduct);

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: populatedProduct,
    });
  } catch (error) {
    console.error("❌ createProduct Error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================
   GET ALL PRODUCTS (PUBLIC)
========================= */
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("userId", "_id firstName");

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================
   GET SINGLE PRODUCT
========================= */
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("userId", "_id firstName");

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid product ID",
    });
  }
};

/* =========================
   UPDATE PRODUCT (ADMIN)
========================= */
exports.updateProduct = async (req, res) => {
  try {
    // ✅ price validation (no minus / zero)
    if (req.body.price !== undefined && req.body.price <= 0) {
      return res.status(400).json({
        success: false,
        message: "Price must be greater than 0",
      });
    }

    // ✅ image update
    if (req.file?.buffer) {
      req.body.image = await uploadFile(req.file.buffer);
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate("userId", "_id firstName");

    if (!updatedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: updatedProduct,
    });
  } catch (error) {
    console.error("updateProduct Error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================
   DELETE PRODUCT (ADMIN)
========================= */
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error("deleteProduct Error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* =========================
   UPDATE PRODUCT (ADMIN)
========================= */
exports.updateProduct = async (req, res) => {
  try {
    const { title, price, description } = req.body;
    const { id } = req.params;

    // Find the product
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Update fields
    if (title) product.title = title;
    if (price !== undefined) product.price = price;
    if (description) product.description = description;

    // Handle image update if provided
    if (req.file?.buffer) {
      const imageUrl = await uploadFile(req.file.buffer);
      product.image = imageUrl;
    }

    await product.save();

    const updatedProduct = await Product.findById(id)
      .populate("userId", "_id firstName");

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: updatedProduct,
    });
  } catch (error) {
    console.error("updateProduct Error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
