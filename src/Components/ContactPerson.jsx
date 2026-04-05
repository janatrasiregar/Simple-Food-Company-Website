
export default function ContactPerson() {

    return(<>

    <h1 className="cp-h1" id="contact">Contact Us</h1>

    <div className="cp-container">
        <div>
            <h1>Person's Name</h1><br />
                <p>Email: <a href="mailto:name@example.com" className="no-underline">name@example.com</a></p>
                <p>Number: 123-456-678-900</p>
        </div>
    </div>
    </>)
}