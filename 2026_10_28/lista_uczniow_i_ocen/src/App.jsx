import {useState} from "react";
import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
import {students} from './data/students.js'

function App() {
    const [studentsList, setStudentsList] = useState(students)
    const [showingBetterStudents, setShowingBetterStudents] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        const nameSurname = e.target.nameSurname.value.trim()
        const grade = e.target.grade.value

        if(!nameSurname || !grade)
        {
            alert("Pola muszą być wypełnione!")
        }
        else if (isNaN(grade) || ![1,2,3,4,5,6].includes(parseInt(grade)))
        {
            alert("Ocena musi być z zakresu [1;6]")
        }
        else
        {
            setStudentsList(prev => [...prev, {id: studentsList.length+1, name: nameSurname, grade: grade}])
        }
    }

    return (
        <>
            <div className="w-75 mx-auto">
                <h1>Lista uczniów</h1>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="nameSurname" className="form-label">Imię i nazwisko</label>
                        <input type="text" id="nameSurname" name="nameSurname" className="form-control"/>
                    </div>

                    <select name="grade" id="grade" className="form-select">
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                        <option value="6">6</option>
                    </select>

                    <button type="submit" className="btn btn-primary my-2">Dodaj ucznia</button>
                </form>

                <div className="form-check form-switch m-2">
                    <input className="form-check-input" type="checkbox" role="switch" id="switch_good_students" checked={showingBetterStudents} onClick={()=> {
                        setShowingBetterStudents(!showingBetterStudents)
                        console.log(showingBetterStudents)
                    }}/>
                    <label className="form-check-label" htmlFor="switch_good_students">Pokaż tylko uczniów z oceną powyżej
                        3</label>
                </div>

                <div className="border">
                    <table className="table table-striped mb-0">
                        <thead>
                        <tr>
                            <th>Imię i nazwisko</th>
                            <th>Ocena</th>
                        </tr>
                        </thead>
                        <tbody>
                        { showingBetterStudents && studentsList.filter((student) => student.grade > 3).map((student) => (
                            <tr key={student.id}>
                                <td>{student.name}</td>
                                <td>{student.grade}</td>
                            </tr>
                        ))}
                        { !showingBetterStudents && studentsList.map((student) => (
                            <tr key={student.id}>
                                <td>{student.name}</td>
                                <td>{student.grade}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>

        </>
    )
}

export default App
