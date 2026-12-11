import type { counters } from "../types";

function Spreadsheet({internCount, respondCount}: counters) {
  
    return(
    <>
        <section id="Table-Stats">
            <h2>Internship Spreadsheet</h2>
            <p className = "stats">
                <span>Applied: {internCount}</span>
                <span>Responded: {respondCount}</span>
            </p>

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Internship Name</th>
                            <th>Link</th>
                            <th>Date Applied</th>
                            <th>Response Back</th>
                            <th>Interview</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr></tr>
                    </tbody>

                </table>
            </div>
        </section>
    </>
    )
}

export default Spreadsheet;