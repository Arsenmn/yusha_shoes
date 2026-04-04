import type { Category, Product } from "../../types/api";

type HeaderProps = {
  activeMenu: "categories" | "products" | null;
  adminHref: string;
  categories: Category[];
  isAdmin: boolean;
  onCloseMenu: () => void;
  onOpenCategories: () => void;
  onOpenProducts: () => void;
  products: Product[];
};

function Header({
  activeMenu,
  adminHref,
  categories,
  isAdmin,
  onCloseMenu,
  onOpenCategories,
  onOpenProducts,
  products,
}: HeaderProps) {
  return (
    <>
      <header
        className="sticky top-0 z-30 flex w-full flex-col gap-4 border-b border-[rgba(255,255,255,0.35)] bg-[rgba(244,244,246,0.78)] px-4 py-4 shadow-[0_0.9rem_2rem_rgba(54,54,54,0.07)] backdrop-blur-[24px] md:flex-row md:items-center md:justify-between"
        onMouseLeave={onCloseMenu}
      >
        <a
          className="inline-flex items-center gap-3 text-lg font-bold text-[#1f1f1c] no-underline"
          href="#home"
        >
          <span className="grid size-9 place-items-center rounded-full border border-[rgba(35,35,35,0.16)] bg-white/74">
            <span
              aria-hidden="true"
              className="h-[0.9rem] w-[0.9rem] rounded-[999px_999px_999px_0.2rem] border-2 border-[#272723] rotate-[-40deg]"
            />
          </span>
          <span>Stride</span>
        </a>

        <nav
          aria-label="Primary"
          className="flex flex-wrap items-center gap-4 text-[0.92rem] text-[rgba(32,32,29,0.72)] md:justify-center"
        >
          <button
            className="cursor-pointer border-0 bg-transparent p-0"
            type="button"
            onMouseEnter={onOpenCategories}
          >
            Categories
          </button>
          <button
            className="cursor-pointer border-0 bg-transparent p-0"
            type="button"
            onMouseEnter={onOpenProducts}
          >
            Products
          </button>
          <a className="no-underline" href="#story" onMouseEnter={onCloseMenu}>
            Company
          </a>
          <a className="no-underline" href="#notes" onMouseEnter={onCloseMenu}>
            Resources
          </a>
        </nav>

        <div className="flex flex-wrap items-center gap-3">
          <a
            className="inline-flex min-h-[2.55rem] items-center justify-center rounded-full border border-[rgba(54,54,54,0.1)] bg-white/60 px-[0.95rem] py-2 text-[0.9rem] font-bold text-[#232320] no-underline"
            href={adminHref}
          >
            {isAdmin ? "Admin Panel" : "Login"}
          </a>
          <a
            className="inline-flex min-h-[2.55rem] items-center gap-3 rounded-full bg-[#242420] px-1 py-1 pl-[0.95rem] text-[0.9rem] font-bold text-[#f6f2ea] no-underline shadow-[0_1rem_1.8rem_rgba(36,36,32,0.16)]"
            href="#catalogue"
          >
            <span>Get a Demo</span>
            <span
              aria-hidden="true"
              className="grid h-[1.95rem] w-[1.95rem] place-items-center rounded-full bg-[#f0ece4] text-[0.88rem] text-[#232320]"
            >
              ↗
            </span>
          </a>
        </div>

        {activeMenu ? (
          <div className="absolute left-0 right-0 top-full z-20 border-b border-[rgba(255,255,255,0.35)] bg-[rgba(244,244,246,0.9)] px-4 py-5 shadow-[0_1.1rem_2.2rem_rgba(54,54,54,0.08)] backdrop-blur-[30px]">
            {activeMenu === "categories" ? (
              <div className="grid gap-6 md:grid-cols-[minmax(12rem,16rem)_minmax(0,1fr)]">
                <div className="grid content-start gap-2">
                  <span className="text-[0.78rem] font-bold uppercase tracking-[0.12em] text-[rgba(32,32,29,0.48)]">
                    Categories
                  </span>
                  <p className="max-w-[24ch] text-[rgba(32,32,29,0.66)]">
                    Browse every live category currently available in the
                    storefront catalogue.
                  </p>
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  {categories.length ? (
                    categories.map((category) => (
                      <a
                        key={category.id}
                        className="grid gap-1 rounded-[0.9rem] border border-white/28 bg-white/38 px-[0.9rem] py-[0.8rem] no-underline"
                        href="#catalogue"
                      >
                        <strong className="text-[0.98rem] text-[#1f1f1c]">
                          {category.name}
                        </strong>
                        <span className="text-[0.88rem] text-[rgba(32,32,29,0.58)]">
                          {category.slug}
                        </span>
                      </a>
                    ))
                  ) : (
                    <div className="grid gap-1 rounded-[0.9rem] border border-white/28 bg-white/38 px-[0.9rem] py-[0.8rem]">
                      <strong className="text-[0.98rem] text-[#1f1f1c]">
                        No categories yet
                      </strong>
                      <span className="text-[0.88rem] text-[rgba(32,32,29,0.58)]">
                        Add categories in admin to populate this menu.
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-[minmax(12rem,16rem)_minmax(0,1fr)]">
                <div className="grid content-start gap-2">
                  <span className="text-[0.78rem] font-bold uppercase tracking-[0.12em] text-[rgba(32,32,29,0.48)]">
                    Products
                  </span>
                  <p className="max-w-[24ch] text-[rgba(32,32,29,0.66)]">
                    A quick look at current featured products from the live
                    storefront feed.
                  </p>
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  {products.length ? (
                    products.slice(0, 6).map((product) => (
                      <a
                        key={product.id}
                        className="grid gap-1 rounded-[0.9rem] border border-white/28 bg-white/38 px-[0.9rem] py-[0.8rem] no-underline"
                        href="#catalogue"
                      >
                        <strong className="text-[0.98rem] text-[#1f1f1c]">
                          {product.name}
                        </strong>
                        <span className="text-[0.88rem] text-[rgba(32,32,29,0.58)]">
                          {product.category?.name ?? "Catalogue item"}
                        </span>
                      </a>
                    ))
                  ) : (
                    <div className="grid gap-1 rounded-[0.9rem] border border-white/28 bg-white/38 px-[0.9rem] py-[0.8rem]">
                      <strong className="text-[0.98rem] text-[#1f1f1c]">
                        No products yet
                      </strong>
                      <span className="text-[0.88rem] text-[rgba(32,32,29,0.58)]">
                        Add products in admin to populate this menu.
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : null}
      </header>

      {activeMenu ? (
        <div
          className="fixed inset-0 z-10 bg-[rgba(236,236,239,0.2)] backdrop-blur-[16px]"
          onMouseEnter={onCloseMenu}
        />
      ) : null}
    </>
  );
}

export default Header;
