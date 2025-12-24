

const Dashboardlayout = ({children}: {children:React.ReactNode}) => {
  

    
    return (
        <div className="flex flex-col h-full bg-amber-50 ">
           
            <div className="flex flex-1 h-full">
           
                <div  className="flex-1 h-full overflow-auto">
                    <main className="p-4 h-full ">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}
 
export default Dashboardlayout;