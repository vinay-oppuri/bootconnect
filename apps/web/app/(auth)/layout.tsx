interface Prorp {
    children: React.ReactNode
}

const Layout = ({ children }: Prorp) => {
    return (
        <div className="flex min-h-screen w-full items-center justify-center">
            {children}
        </div>
    )
}
export default Layout