function AdminDashboardPage() {
  return (
    <div className="grid content-start gap-3">
      <div className="flex flex-col items-start justify-between gap-4 min-[721px]:flex-row">
        <p className="mb-[0.9rem] text-xs font-bold uppercase tracking-[0.16em] text-[#9a6e00]">Overview</p>
        <h1>Admin section is connected and protected.</h1>
        <p className="text-[#81662a]">
          This is the minimal shell for the next step: CRUD interfaces for products and categories.
        </p>
      </div>

      <div className="grid gap-3 min-[721px]:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]">
        <article className="flex min-h-full flex-col gap-3 rounded-[1.6rem] border border-[rgba(143,110,22,0.1)] bg-white/82 p-[1.35rem] shadow-[0_1.2rem_2.4rem_rgba(177,145,72,0.1)]">
          <strong>Route protection</strong>
          <p className="text-[#81662a]">Unauthenticated users are redirected to `/admin/login`.</p>
        </article>
        <article className="flex min-h-full flex-col gap-3 rounded-[1.6rem] border border-[rgba(143,110,22,0.1)] bg-white/82 p-[1.35rem] shadow-[0_1.2rem_2.4rem_rgba(177,145,72,0.1)]">
          <strong>Token storage</strong>
          <p className="text-[#81662a]">JWT access token is stored in localStorage for this MVP.</p>
        </article>
        <article className="flex min-h-full flex-col gap-3 rounded-[1.6rem] border border-[rgba(143,110,22,0.1)] bg-white/82 p-[1.35rem] shadow-[0_1.2rem_2.4rem_rgba(177,145,72,0.1)]">
          <strong>Next step</strong>
          <p className="text-[#81662a]">Products and categories pages are already routed and ready for CRUD UI.</p>
        </article>
      </div>
    </div>
  )
}

export default AdminDashboardPage
