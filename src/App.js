import React, { useState } from "react";

const App = () => {
    const [title, setTitle] = useState("");
    const [details, setDetails] = useState("");
    const [notes, setNotes] = useState([]);

    const submitHandler = (e) => {
        e.preventDefault();

        if (!title || !details) return;

        const newNote = {
            id: Date.now(),
            title,
            details,
        };

        setNotes([...notes, newNote]);
        setTitle("");
        setDetails("");
    };

    // ❌ DELETE NOTE
    const deleteHandler = (id) => {
        const filteredNotes = notes.filter((note) => note.id !== id);
        setNotes(filteredNotes);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white">
            <form onSubmit={submitHandler} className="flex gap-10 p-10">

                {/* LEFT FORM */}
                <div className="w-1/2 flex flex-col gap-4">
                    <h1 className="text-2xl font-bold">Add Notes</h1>

                    <input
                        type="text"
                        placeholder="Enter note title"
                        className="px-5 py-2 rounded-lg text-black outline-none"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <textarea
                        placeholder="Write note details"
                        className="px-5 py-2 h-32 rounded-lg text-black outline-none resize-none"
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                    />

                    <button
                        type="submit"
                        className="bg-white text-black py-2 rounded-lg font-semibold hover:bg-gray-200 transition"
                    >
                        Add Note
                    </button>
                </div>

                {/* RIGHT NOTES AREA */}
                <div className="w-1/2 rounded-3xl p-6 bg-gradient-to-br from-purple-900/40 to-pink-900/40">
                    <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
                        Recent Notes
                    </h1>

                    {notes.length === 0 && (
                        <p className="text-gray-300">No notes added yet.</p>
                    )}

                    <div className="flex flex-wrap gap-6">
                        {notes.map((note) => (
                            <div
                                key={note.id}
                                className="
                                    relative w-44 h-44 p-4 rounded-2xl
                                    bg-white/80 backdrop-blur-lg
                                    shadow-lg shadow-purple-500/30
                                    text-black
                                    hover:scale-105
                                    transition-all duration-300
                                "
                            >
                                {/* DELETE BUTTON */}
                                <button
                                    type="button"
                                    onClick={() => deleteHandler(note.id)}
                                    className="
                                        absolute top-2 right-2
                                        text-red-600 font-bold
                                        hover:scale-110
                                    "
                                >
                                    ✕
                                </button>

                                <h2 className="font-bold text-lg truncate">
                                    {note.title}
                                </h2>

                                <p className="text-sm mt-2 text-gray-700 line-clamp-4">
                                    {note.details}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

            </form>
        </div>
    );
};

export default App;
