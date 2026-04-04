import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { cn } from '../../lib/utils'
import { clearAdminToken } from '../../utils/auth'

function AdminLayout() {
  const navigate = useNavigate()

  function handleLogout() {
    clearAdminToken()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="relative grid min-h-screen gap-4 rounded-[2rem] border border-[rgba(132,102,29,0.14)] bg-[radial-gradient(circle_at_top_left,rgba(255,239,176,0.45),transparent_28%),linear-gradient(180deg,#fff8e8_0%,#fffdf7_100%)] p-4 shadow-[0_1rem_2rem_rgba(177,145,72,0.12)] min-[1101px]:grid-cols-[18rem_minmax(0,1fr)] max-[720px]:rounded-3xl max-[720px]:p-4">
      <aside className="grid content-start gap-4 rounded-[1.6rem] border border-[rgba(143,110,22,0.1)] bg-white/82 p-[1.35rem] shadow-[0_1.2rem_2.4rem_rgba(177,145,72,0.1)]">
        <div className="grid gap-3">
          <strong>Yusha Admin</strong>
          <p className="text-[#81662a]">Minimal protected area for product management.</p>
        </div>
        <nav className="inline-flex flex-wrap gap-2" aria-label="Admin navigation">
          <NavLink
            className={({ isActive }) =>
              cn(
                'rounded-full border border-[rgba(143,110,22,0.1)] bg-white/72 px-4 py-[0.65rem] text-[#513b08] no-underline',
                isActive && 'bg-[linear-gradient(180deg,#ffe57f_0%,#ffd24c_100%)]',
              )
            }
            end
            to="/admin"
          >
            Overview
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              cn(
                'rounded-full border border-[rgba(143,110,22,0.1)] bg-white/72 px-4 py-[0.65rem] text-[#513b08] no-underline',
                isActive && 'bg-[linear-gradient(180deg,#ffe57f_0%,#ffd24c_100%)]',
              )
            }
            to="/admin/products"
          >
            Products
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              cn(
                'rounded-full border border-[rgba(143,110,22,0.1)] bg-white/72 px-4 py-[0.65rem] text-[#513b08] no-underline',
                isActive && 'bg-[linear-gradient(180deg,#ffe57f_0%,#ffd24c_100%)]',
              )
            }
            to="/admin/categories"
          >
            Categories
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              cn(
                'rounded-full border border-[rgba(143,110,22,0.1)] bg-white/72 px-4 py-[0.65rem] text-[#513b08] no-underline',
                isActive && 'bg-[linear-gradient(180deg,#ffe57f_0%,#ffd24c_100%)]',
              )
            }
            to="/admin/subcategories"
          >
            Subcategories
          </NavLink>
          <NavLink className="rounded-full border border-[rgba(143,110,22,0.1)] bg-white/72 px-4 py-[0.65rem] text-[#513b08] no-underline" to="/">
            Storefront
          </NavLink>
        </nav>
        <button className="inline-flex min-h-[3.25rem] w-full items-center justify-center rounded-full border border-[rgba(143,110,22,0.16)] bg-white/72 px-[1.35rem] py-[0.85rem] font-bold text-[#513b08] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-[2px]" onClick={handleLogout} type="button">
          Logout
        </button>
      </aside>

      <section className="grid content-start gap-4 rounded-[1.6rem] border border-[rgba(143,110,22,0.1)] bg-white/82 p-[1.35rem] shadow-[0_1.2rem_2.4rem_rgba(177,145,72,0.1)]">
        <Outlet />
      </section>
    </div>
  )
}

export default AdminLayout
