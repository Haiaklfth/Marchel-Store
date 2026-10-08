import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  // =========================
  // LOAD CART
  // =========================

  useEffect(() => {
    const savedCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    const normalizedCart = savedCart.map((item) => ({
      ...item,
      quantity: Number(item.quantity) || 1,
    }));

    setCartItems(normalizedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(normalizedCart)
    );
  }, []);

  // =========================
  // FORMAT PRICE
  // =========================

  const formatPrice = (price) => {
    return `Rp ${Number(price).toLocaleString("id-ID")}`;
  };

  // =========================
  // UPDATE QUANTITY
  // =========================

  const updateQuantity = (index, type) => {
    const updatedCart = [...cartItems];

    if (type === "increase") {
      updatedCart[index].quantity += 1;
    }

    if (type === "decrease") {
      if (updatedCart[index].quantity > 1) {
        updatedCart[index].quantity -= 1;
      }
    }

    setCartItems(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    window.dispatchEvent(
      new Event("cartUpdated")
    );
  };

  // =========================
  // REMOVE ITEM
  // =========================

  const removeItem = (index) => {
    const updatedCart = cartItems.filter(
      (_, itemIndex) => itemIndex !== index
    );

    setCartItems(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    window.dispatchEvent(
      new Event("cartUpdated")
    );
  };

  // =========================
  // TOTAL
  // =========================

  const subtotal = cartItems.reduce(
    (total, item) =>
      total +
      Number(item.price) * Number(item.quantity),
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) =>
      total + Number(item.quantity),
    0
  );

  // =========================
  // EMPTY CART
  // =========================

  if (cartItems.length === 0) {
    return (
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center">

          <div className="flex justify-center mb-6">
            <ShoppingCartIcon />
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Keranjang Kamu Masih Kosong
          </h1>

          <p className="text-gray-500 mt-3">
            Yuk pilih produk yang kamu suka dan
            tambahkan ke keranjang.
          </p>

        </div>

      </section>
    );
  }

  // =========================
  // CART
  // =========================

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">

      {/* =========================
          TITLE
      ========================== */}

      <div className="mb-8">

        <h1 className="text-3xl font-bold text-gray-900">
          Keranjang
        </h1>

        <p className="text-gray-500 mt-2">
          {totalItems} barang di keranjang kamu
        </p>

      </div>

      {/* =========================
          CART CONTENT
      ========================== */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* PRODUCT LIST */}

        <div className="lg:col-span-2 space-y-4">

          {cartItems.map((item, index) => (

            <div
              key={`${item.id}-${item.selectedColor}-${item.selectedSize}`}
              className="bg-white border border-gray-200 rounded-2xl p-5"
            >

              <div className="flex gap-5">

                {/* IMAGE */}

                <div className="w-28 h-28 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-contain p-3"
                  />

                </div>

                {/* INFO */}

                <div className="flex-1">

                  <div className="flex justify-between gap-4">

                    <div>

                      <h2 className="font-semibold text-lg text-gray-900">
                        {item.name}
                      </h2>

                      <p className="text-blue-600 font-semibold mt-2">
                        {formatPrice(item.price)}
                      </p>

                    </div>

                    {/* REMOVE */}

                    <button
                      onClick={() =>
                        removeItem(index)
                      }
                      className="flex items-center gap-1 text-gray-400 hover:text-red-500 transition"
                    >
                      <Trash2 size={17} />
                      <span>Hapus</span>
                    </button>

                  </div>

                  {/* VARIANT */}

                  <div className="flex flex-wrap gap-3 mt-3">

                    {item.selectedColor && (
                      <span className="text-sm bg-gray-100 px-3 py-1 rounded-lg">
                        Warna: {item.selectedColor}
                      </span>
                    )}

                    {item.selectedSize && (
                      <span className="text-sm bg-gray-100 px-3 py-1 rounded-lg">
                        Pilihan: {item.selectedSize}
                      </span>
                    )}

                  </div>

                  {/* QUANTITY */}

                  <div className="flex items-center justify-between mt-5">

                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">

                      <button
                        onClick={() =>
                          updateQuantity(
                            index,
                            "decrease"
                          )
                        }
                        className="w-10 h-10 hover:bg-gray-100 transition"
                      >
                        −
                      </button>

                      <span className="w-12 text-center font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(
                            index,
                            "increase"
                          )
                        }
                        className="w-10 h-10 hover:bg-gray-100 transition"
                      >
                        +
                      </button>

                    </div>

                    <p className="font-semibold text-gray-900">
                      {formatPrice(
                        item.price * item.quantity
                      )}
                    </p>

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* =========================
            SUMMARY
        ========================== */}

        <div>

          <div className="border border-gray-200 rounded-2xl p-6 sticky top-24">

            <h2 className="text-xl font-bold text-gray-900">
              Ringkasan Pesanan
            </h2>

            <div className="border-t border-gray-200 my-5"></div>

            <div className="flex justify-between text-gray-600">

              <span>
                Subtotal
              </span>

              <span>
                {formatPrice(subtotal)}
              </span>

            </div>

            <div className="flex justify-between text-gray-600 mt-3">

              <span>
                Pengiriman
              </span>

              <span className="text-green-600 font-medium">
                Gratis
              </span>

            </div>

            <div className="border-t border-gray-200 my-5"></div>

            <div className="flex justify-between items-center">

              <span className="font-semibold">
                Total
              </span>

              <span className="text-2xl font-bold text-blue-600">
                {formatPrice(subtotal)}
              </span>

            </div>

            <button
              className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold mt-6 hover:bg-blue-700 transition"
            >
              Lanjut ke Checkout
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

// =========================
// EMPTY CART ICON
// =========================

function ShoppingCartIcon() {
  return (
    <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center text-4xl">
      🛒
    </div>
  );
}

export default Cart;