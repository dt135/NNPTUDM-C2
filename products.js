
// 1. Khai báo constructor function Product để tạo đối tượng sản phẩm
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// 2. Khởi tạo mảng products gồm ít nhất 5 sản phẩm, thuộc tối thiểu 2 danh mục khác nhau
const products = [
    new Product(1, "Laptop Dell XPS 13", 1200, 5, "Electronics", true),
    new Product(2, "Chuột không dây Logitech", 25, 15, "Accessories", true),
    new Product(3, "Bàn phím cơ RGB", 80, 8, "Accessories", true),
    new Product(4, "Tai nghe Bluetooth Sony", 150, 0, "Electronics", true),
    new Product(5, "Sạc dự phòng 20000mAh", 35, 12, "Accessories", false),
    new Product(6, "Màn hình LG 27 inch", 300, 3, "Electronics", true)
];

console.log("=".repeat(60));
console.log("DANH SÁCH SẢN PHẨM");
console.log("=".repeat(60));
console.log(products);
console.log("");

// 3. Tạo mảng mới chỉ chứa name và price của mỗi sản phẩm
const productNamesAndPrices = products.map(product => ({
    name: product.name,
    price: product.price
}));

console.log("=".repeat(60));
console.log("3. MẢNG CHỈ CHỨA NAME VÀ PRICE");
console.log("=".repeat(60));
console.log(productNamesAndPrices);
console.log("");

// 4. Lọc các sản phẩm còn hàng trong kho (quantity > 0)
const inStockProducts = products.filter(product => product.quantity > 0);

console.log("=".repeat(60));
console.log("4. SẢN PHẨM CÒN HÀNG (quantity > 0)");
console.log("=".repeat(60));
console.log(inStockProducts);
console.log("");

// 5. Kiểm tra xem có ít nhất một sản phẩm có giá > 30 hay không
const hasExpensiveProduct = products.some(product => product.price > 30);

console.log("=".repeat(60));
console.log("5. KIỂM TRA SẢN PHẨM CÓ GIÁ > 30");
console.log("=".repeat(60));
console.log(`Có ít nhất một sản phẩm có giá > 30: ${hasExpensiveProduct}`);
console.log("");

// 6. Kiểm tra xem tất cả sản phẩm thuộc danh mục "Accessories" có đang được bán hay không
const accessoriesProducts = products.filter(product => product.category === "Accessories");
const allAccessoriesAvailable = accessoriesProducts.every(product => product.isAvailable === true);

console.log("=".repeat(60));
console.log("6. KIỂM TRA TẤT CẢ SẢN PHẨM ACCESSORIES ĐANG ĐƯỢC BÁN");
console.log("=".repeat(60));
console.log(`Sản phẩm Accessories:`, accessoriesProducts.map(p => p.name));
console.log(`Tất cả sản phẩm Accessories đang được bán: ${allAccessoriesAvailable}`);
console.log("");

// 7. Tính tổng giá trị kho hàng (Giá trị kho = price × quantity)
const totalInventoryValue = products.reduce((total, product) => {
    return total + (product.price * product.quantity);
}, 0);

console.log("=".repeat(60));
console.log("7. TỔNG GIÁ TRỊ KHO HÀNG");
console.log("=".repeat(60));
console.log(`Tổng giá trị kho hàng: ${totalInventoryValue.toLocaleString()} USD`);
console.log("");

// Chi tiết giá trị từng sản phẩm
console.log("Chi tiết giá trị từng sản phẩm:");
products.forEach(product => {
    const productValue = product.price * product.quantity;
    console.log(`  - ${product.name}: ${product.price} × ${product.quantity} = ${productValue.toLocaleString()} USD`);
});
console.log("");

// 8. Dùng for...of duyệt mảng products và in ra: Tên sản phẩm – Danh mục – Trạng thái bán
console.log("=".repeat(60));
console.log("8. DUYỆT MẢNG VỚI FOR...OF");
console.log("=".repeat(60));
for (const product of products) {
    const status = product.isAvailable ? "Đang bán" : "Ngừng bán";
    console.log(`${product.name} – ${product.category} – ${status}`);
}
console.log("");

// 9. Dùng for...in để in ra tên các thuộc tính và giá trị tương ứng
console.log("=".repeat(60));
console.log("9. DUYỆT ĐỐI TƯỢNG VỚI FOR...IN");
console.log("=".repeat(60));

// Dùng for...in cho từng sản phẩm
products.forEach((product, index) => {
    console.log(`\n--- Sản phẩm ${index + 1}: ${product.name} ---`);
    console.log("Tên các thuộc tính và giá trị tương ứng:");
    for (const key in product) {
        console.log(`  ${key}: ${product[key]}`);
    }
});
console.log("");

// 10. Lấy danh sách tên các sản phẩm đang được bán và còn hàng
const availableInStockProducts = products.filter(
    product => product.isAvailable === true && product.quantity > 0
).map(product => product.name);

console.log("=".repeat(60));
console.log("10. SẢN PHẨM ĐANG ĐƯỢC BÁN VÀ CÒN HÀNG");
console.log("=".repeat(60));
console.log("Danh sách tên các sản phẩm:");
availableInStockProducts.forEach((name, index) => {
    console.log(`  ${index + 1}. ${name}`);
});
console.log("");

// Chi tiết đầy đủ
console.log("Chi tiết đầy đủ:");
products.filter(product => product.isAvailable === true && product.quantity > 0)
    .forEach(product => {
        console.log(`  - ${product.name} (ID: ${product.id}, Giá: ${product.price}, Số lượng: ${product.quantity})`);
    });

console.log("");
console.log("=".repeat(60));
console.log("HOÀN THÀNH BÀI TẬP!");
console.log("=".repeat(60));
