import type { counters } from "../types";


function Home({internCount, setInternCount, respondCount, setRespondCount}: counters) {
    

    return(
    <>
        <section id="next-steps">
            <div className="buttonStack">
                <h2>Application Stats</h2>
                <button type="button" className="counter" onClick={() => setInternCount((internCount) => internCount + 1)}>
                    Interships applied for: {internCount}
                </button>


                <button
                type="button"
                className="counter"
                onClick={() => setRespondCount((respondCount) => respondCount + 1)}
                >
                Interships responeded: {respondCount}
                </button>
          
            </div>
        
        </section>
    </>
    )
}

export default Home;