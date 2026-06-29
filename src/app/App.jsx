import { useState } from "react";

function App() {
  const [selectedAudience, setSelectedAudience] = useState("track");

  const audiences = [
    {
      id: "single",
      icon: "person",
      title: "Single Student",
      desc: "Send to one student.",
    },
    {
      id: "multiple",
      icon: "groups",
      title: "Multiple Students",
      desc: "Select specific students.",
    },
    {
      id: "track",
      icon: "layers",
      title: "Entire Track",
      desc: "Send to a full track.",
    },
    {
      id: "custom",
      icon: "alternate_email",
      title: "Custom Emails",
      desc: "Paste external emails.",
    },
  ];

  const students = ["Ahmed Mohamed", "Sara Ali", "Omar Hassan", "Mona Adel"];

  const toolbarIcons = [
    "format_bold",
    "format_italic",
    "format_underlined",
    "format_color_text",
    "format_list_bulleted",
    "format_list_numbered",
    "format_align_left",
    "format_align_center",
    "link",
    "image",
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-body-md pb-32">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-blue-600">SD System</h1>
            <p className="text-sm text-slate-500">Email Center</p>
          </div>

          <button className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-blue-50 transition">
            <span className="material-symbols-outlined text-slate-700">
              account_circle
            </span>
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 mt-10">
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
            <span className="material-symbols-outlined">mail</span>
            Compose Email
          </span>

          <h2 className="text-4xl font-bold mb-3">New Email</h2>

          <p className="text-lg text-slate-500">
            Compose, preview, and send professional emails to your students.
          </p>
        </div>

        <div className="bg-white rounded-[28px] border border-slate-200 shadow-xl shadow-blue-100/40 overflow-hidden">
          <div className="p-8 space-y-10">
            <section>
              <h3 className="text-xl font-semibold mb-5">Recipients</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {audiences.map((audience) => (
                  <button
                    key={audience.id}
                    onClick={() => setSelectedAudience(audience.id)}
                    className={`text-left rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                      selectedAudience === audience.id
                        ? "border-blue-600 bg-blue-50 shadow-md shadow-blue-200"
                        : "border-slate-200 bg-white hover:border-blue-400"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-5">
                      <span className="material-symbols-outlined text-blue-600 text-3xl">
                        {audience.icon}
                      </span>

                      {selectedAudience === audience.id && (
                        <span className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center">
                          <span className="material-symbols-outlined text-[18px]">
                            check
                          </span>
                        </span>
                      )}
                    </div>

                    <h4 className="font-bold text-lg mb-2">{audience.title}</h4>
                    <p className="text-slate-500">{audience.desc}</p>
                  </button>
                ))}
              </div>
            </section>

            {selectedAudience === "single" && (
              <section>
                <label className="font-semibold text-slate-700 mb-2 block">
                  Search Student
                </label>

                <input
                  type="text"
                  placeholder="Search by student name..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500"
                />

                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                  {students.map((student) => (
                    <button
                      key={student}
                      className="text-left px-4 py-3 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition"
                    >
                      {student}
                    </button>
                  ))}
                </div>
              </section>
            )}

            {selectedAudience === "multiple" && (
              <section>
                <label className="font-semibold text-slate-700 mb-3 block">
                  Select Students
                </label>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {students.map((student) => (
                    <label
                      key={student}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50 cursor-pointer transition"
                    >
                      <input type="checkbox" className="w-5 h-5 accent-blue-600" />
                      <span>{student}</span>
                    </label>
                  ))}
                </div>
              </section>
            )}

            {selectedAudience === "track" && (
              <section>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {[
                    ["Track", "Full-Stack Web Dev", "school"],
                    ["Intake", "Spring 2024", "calendar_month"],
                    ["Group", "All Sections", "groups"],
                  ].map(([label, value, icon]) => (
                    <div key={label}>
                      <label className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2 block">
                        {label}
                      </label>

                      <div className="relative">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                          {icon}
                        </span>

                        <select className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 py-4 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 appearance-none">
                          <option>{value}</option>
                          <option>Option 2</option>
                          <option>Option 3</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-sm text-slate-500 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
                  This email will be sent to approximately{" "}
                  <strong className="text-blue-700">254 students</strong>.
                </p>
              </section>
            )}

            {selectedAudience === "custom" && (
              <section>
                <label className="font-semibold text-slate-700 mb-2 block">
                  Custom Emails
                </label>

                <textarea
                  rows="5"
                  placeholder="Paste emails here, separated by comma or new line..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500"
                ></textarea>
              </section>
            )}

            <section>
              <label className="font-semibold text-slate-700 mb-2 block">
                Subject
              </label>

              <input
                type="text"
                placeholder="e.g. Important Update Regarding Your Upcoming Module Assessment"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500"
              />
            </section>

            <section>
              <label className="font-semibold text-slate-700 mb-2 block">
                Email Template
              </label>

              <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500">
                <option>Select Template</option>
                <option>Assignment Reminder</option>
                <option>Warning Email</option>
                <option>Congratulations</option>
                <option>Meeting Invitation</option>
                <option>Graduation Project Update</option>
              </select>
            </section>

            <section>
              <label className="font-semibold text-slate-700 mb-2 block">
                Message Editor
              </label>

              <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="bg-blue-50 px-4 py-3 flex flex-wrap items-center gap-3 border-b border-slate-200">
                  <select className="bg-transparent border-none focus:ring-0 pr-8">
                    <option>Inter Sans-Serif</option>
                    <option>Georgia Serif</option>
                    <option>Roboto Mono</option>
                  </select>

                  <div className="h-7 w-px bg-slate-300"></div>

                  {toolbarIcons.map((icon) => (
                    <button
                      key={icon}
                      className="w-9 h-9 rounded-lg hover:bg-white flex items-center justify-center transition"
                    >
                      <span className="material-symbols-outlined text-[21px]">
                        {icon}
                      </span>
                    </button>
                  ))}
                </div>

                <div
                  contentEditable
                  suppressContentEditableWarning
                  className="min-h-[520px] p-8 bg-white focus:outline-none text-lg leading-8"
                >
                  <p>Dear Students,</p>
                  <br />
                  <p>Start writing your message here...</p>
                </div>
              </div>
            </section>

            <section>
              <div className="border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center bg-slate-50 hover:border-blue-500 hover:bg-blue-50 transition cursor-pointer">
                <span className="material-symbols-outlined text-4xl text-blue-600 mb-3">
                  cloud_upload
                </span>

                <h3 className="font-bold text-lg mb-1">Drag files here</h3>

                <p className="text-slate-500 mb-4">
                  or browse files from your device
                </p>

                <button className="px-5 py-3 rounded-xl border border-slate-300 bg-white hover:border-blue-500 hover:text-blue-600 transition">
                  Browse Files
                </button>

                <p className="text-sm text-slate-400 mt-4">
                  Max 25MB total. Allowed types: PDF, JPG, PNG, DOCX.
                </p>
              </div>
            </section>
          </div>

          <div className="sticky bottom-0 bg-white/90 backdrop-blur-xl border-t border-slate-200 px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-slate-500">
              Last auto-saved at <strong>10:42 AM</strong>
            </div>

            <div className="flex flex-wrap gap-4 w-full md:w-auto">
              <button className="flex-1 md:flex-none px-8 py-3 rounded-xl border border-slate-300 hover:bg-slate-100 transition">
                Save as Draft
              </button>

              <button className="flex-1 md:flex-none px-8 py-3 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition">
                Preview Email
              </button>

              <button className="flex-1 md:flex-none px-8 py-3 rounded-xl bg-gradient-to-r from-blue-700 to-sky-500 text-white shadow-lg shadow-blue-300 hover:scale-[1.02] active:scale-[0.98] transition flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">send</span>
                Send Email
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;