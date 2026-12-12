import User from "./User.ts";
import Product from "./Product.ts";
import Brand from "./Brand.ts";

Product.belongsTo(User);
User.hasMany(Product);

export {User, Product, Brand};
