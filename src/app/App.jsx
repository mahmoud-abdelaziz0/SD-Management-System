import { useState } from "react";
import Navbar from "../Components/Navbar";
import toast from "react-hot-toast";

function App() {
  // Store the selected recipient type
  const [selectedAudience, setSelectedAudience] = useState("single");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [selectedTrack, setSelectedTrack] = useState("Web & UI");
  const [selectedStudent, setSelectedStudent] = useState(null);
  // const [customEmails, setCustomEmails] = useState("");

  const emailTemplates = {
    assignment: {
      subject: "Assignment Reminder",
      message: `Dear Students,

This is a friendly reminder to submit your assignment before the deadline.

Submission Deadline: [Date]
Submission Link: [Link]

If you have any questions, please don't hesitate to ask.

Best regards,
Mahmoud Abdelaziz`,
    },

    warning: {
      subject: "Performance Warning",
      message: `Dear Student,

This is an official warning regarding your recent attendance and/or performance.

Please make sure to improve your participation and complete all pending tasks.

If you need any support, feel free to contact your instructor.

Best regards,
Mahmoud Abdelaziz`,
    },

    congratulations: {
      subject: "Congratulations!",
      message: `Dear Student,

Congratulations on your outstanding performance.

Keep up the excellent work and continue striving for success.

We are proud of your achievement.

Best regards,
Mahmoud Abdelaziz`,
    },

    meeting: {
      subject: "Meeting Invitation",
      message: `Dear Students,

You are invited to attend an important meeting.

📅 Date:
🕒 Time:
📍 Location / Google Meet Link:

Agenda:
• Project Discussion
• Q&A Session
• Upcoming Tasks

Your attendance is highly appreciated.

Best regards,
Mahmoud Abdelaziz`,
    },

    graduationProject: {
      subject: "Graduation Project Update",
      message: `Dear Graduation Project Team,

Please review the latest updates regarding your graduation project.

Action Items:
• Complete the assigned tasks.
• Push your latest code to GitHub.
• Update the project documentation.
• Prepare for the next review meeting.

Deadline:
[Date]

Best regards,
Mahmoud Abdelaziz`,
    },
  };
  // Recipient types cards data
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

  // Demo students list
  // const students = ["Ahmed Mohamed", "Sara Ali", "Omar Hassan", "Mona Adel"];
  const students = [
    { id: 1, name: "Mahmoud Abdelaziz", email: "mahmoudabdela05@gmail.com" },
    { id: 2, name: "Sara Ali", email: "sara@gmail.com" },
    { id: 3, name: "Omar Hassan", email: "omar@gmail.com" },
    { id: 4, name: "Mona Adel", email: "mona@gmail.com" },
  ];

  // <option>Assignment Reminder</option>
  // <option>Warning Email</option>
  // <option>Congratulations</option>
  // <option>Meeting Invitation</option>
  // <option>Graduation Project Update</option>

  // Events Handlers
  const handleTemplateChange = (e) => {
    const templateKey = e.target.value;
    // console.log(templateKey);
    setSelectedTemplate(templateKey);
    // console.log(selectedTemplate);
    // console.log(emailTemplates[templateKey].subject);
    if (!templateKey) return;
    setSubject(emailTemplates[templateKey].subject);
    setMessage(emailTemplates[templateKey].message);
  };

  const handleSendEmail = () => {
    if (selectedAudience === "single" && !selectedStudent) {
      // alert("Please select a student ");
      toast.error("Please select a student first.");
      return;
    }

    if (!subject.trim()) {
      toast.error("Please enter email subject.");
      return;
    }

    if (!message.trim()) {
      toast.error("Please enter email message.");
      return;
    }

    const emailData = {
      recipientType: "single",
      to: selectedStudent.email,
      studentName: selectedStudent.name,
      subject,
      message,
    };

    console.log("Email Data:", emailData);

    toast.success("Email sent successfully.");
  };

  // Icons used inside the message editor toolbar
  // const toolbarIcons = [
  //   "format_bold",
  //   "format_italic",
  //   "format_underlined",
  //   "format_color_text",
  //   "format_list_bulleted",
  //   "format_list_numbered",
  //   "format_align_left",
  //   "format_align_center",
  //   "link",
  //   "image",
  // ];

  return (
    //🤴🪄 Main page wrapper
    <div className="min-h-screen bg-slate-50 text-slate-900 font-body-md pb-32">
      {/* =================🌟 Header ================= */}
      <Navbar></Navbar>
      {/* =================🌟 Main Content ================= */}
      <main className="max-w-7xl mx-auto px-6 mt-10">
        {/* Page title */}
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

        {/* Main white card */}
        <div className="bg-white rounded-[28px] border border-slate-200 shadow-xl shadow-blue-100/40 overflow-hidden">
          <div className="p-8 space-y-10">
            {/* =================🌟 Recipients Cards ================= */}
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
                    {/* Card icon and selected check mark */}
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

            {/* =================🌟 Single Student Mode ================= */}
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

                {/* Student search results */}
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                  {/* {students.map((student) => (
                    <button
                      key={student.id}
                      className="text-left px-4 py-3 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition"
                    >
                      {student.name}
                    </button>
                  ))} */}
                  {students.map((student) => (
                    <button
                      key={student.id}
                      onClick={() => setSelectedStudent(student)}
                      className={`text-left px-4 py-3 rounded-xl border transition ${
                        selectedStudent?.id === student.id
                          ? "border-blue-600 bg-blue-50"
                          : "border-slate-200 hover:border-blue-500 hover:bg-blue-50"
                      }`}
                    >
                      <p className="font-semibold">{student.name}</p>
                      <p className="text-sm text-slate-500">{student.email}</p>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* =================🌟 Multiple Students Mode ================= */}
            {selectedAudience === "multiple" && (
              <section>
                <label className="font-semibold text-slate-700 mb-3 block">
                  Select Students
                </label>

                {/* Checkbox list */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {students.map((student) => (
                    <label
                      key={student.id}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50 cursor-pointer transition"
                    >
                      <input
                        type="checkbox"
                        className="w-5 h-5 accent-blue-600"
                      />
                      <span>{student.name}</span>
                    </label>
                  ))}
                </div>
              </section>
            )}

            {/* =================🌟 Entire Track Mode ================= */}
            {selectedAudience === "track" && (
              <section>
                {/* Track / Intake / Group filters */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {[
                    {
                      label: "Track",
                      tracks: ["Web & UI", "Mobile Cross", "PD", "IDA"],
                      icon: "school",
                    },
                  ].map(({ label, tracks, icon }) => (
                    <div key={label}>
                      <label className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2 block">
                        {label}
                      </label>
                      <div className="relative">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                          {icon}
                        </span>
                        <select
                          value={selectedTrack}
                          onChange={(e) => setSelectedTrack(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 py-4 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 appearance-none"
                        >
                          {tracks.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Estimated recipients count */}
                <p className="mt-4 text-sm text-slate-500 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
                  This email will be sent to approximately{" "}
                  <strong className="text-blue-700">254 students</strong>.
                </p>
              </section>
            )}

            {/* =================🌟 Custom Emails Mode ================= */}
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

            {/* =================🌟 Subject Section ================= */}
            <section>
              <label className="font-semibold text-slate-700 mb-2 block">
                Subject
              </label>

              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Important Update Regarding Your Upcoming Module Assessment"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500"
              />
            </section>

            {/* =================🌟 Email Template Section ================= */}
            <section>
              <label className="font-semibold text-slate-700 mb-2 block">
                Email Template
              </label>

              <select
                value={selectedTemplate}
                onChange={handleTemplateChange}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500"
              >
                <option value="assignment">Assignment Reminder</option>
                <option value="warning">Warning Email</option>
                <option value="congratulations">Congratulations</option>
                <option value="meeting">Meeting Invitation</option>
                <option value="graduationProject">
                  Graduation Project Update
                </option>
              </select>
            </section>

            {/* =================🌟 Message Editor Section ================= */}
            {/* <section>
              <label className="font-semibold text-slate-700 mb-2 block">
                Message Editor
              </label>

              <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-sm"> */}
            {/* Editor toolbar */}
            {/* <div className="bg-blue-50 px-4 py-3 flex flex-wrap items-center gap-3 border-b border-slate-200">
                  <select className="bg-transparent border-none focus:ring-0 pr-8">
                    <option>Inter Sans-Serif</option>
                    <option>Georgia Serif</option>
                    <option>Roboto Mono</option>
                  </select>

                  <div className="h-7 w-px bg-slate-300"></div> */}

            {/* Toolbar buttons */}
            {/* {toolbarIcons.map((icon) => (
                    <button
                      key={icon}
                      className="w-9 h-9 rounded-lg hover:bg-white flex items-center justify-center transition"
                    >
                      <span className="material-symbols-outlined text-[21px]">
                        {icon}
                      </span>
                    </button>
                  ))}
                </div> */}

            {/* Editable email body */}
            {/* <div
                  contentEditable
                  suppressContentEditableWarning
                  className="min-h-130 p-8 bg-white focus:outline-none text-lg leading-8"
                >
                  <p>Dear Students,</p>
                  <br />
                  <p>Start writing your message here...</p>
                </div>
              </div>
            </section>

             <section>
              <label className="font-semibold text-slate-700 mb-2 block">
                Message
              </label> */}

            <section>
              <label className="font-semibold text-slate-700 mb-2 block">
                Message
              </label>

              <textarea
                rows="12"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Dear Students,&#10;&#10;Start writing your message here..."
                className="w-full rounded-2xl border border-slate-200 bg-white p-6 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 text-lg leading-8 resize-none"
              />
            </section>
            {/* </section> */}

            {/* =================🌟 Attachments Section ================= */}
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

          {/* =================🌟 Bottom Action Bar ================= */}
          <div className="sticky bottom-0 bg-white/90 backdrop-blur-xl border-t border-slate-200 px-8 py-5 flex justify-center gap-4">
            {/* Main action button */}
            <button
              onClick={handleSendEmail}
              className="w-50 flex-1 md:flex-none px-8 py-3 rounded-xl bg-linear-to-r from-blue-700 to-sky-500 text-white shadow-lg shadow-blue-300 hover:scale-[1.02] active:scale-[0.98] transition flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">send</span>
              Send Email
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
