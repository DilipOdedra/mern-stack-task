import { useContext, useState } from "react";
import { FormContext } from "../context/FormContext";

export default function MultiStepForm() {
  const { formData, setFormData } = useContext(FormContext);
  const [step, setStep] = useState(1);

  const handleSubmit = () => {
    console.log("SUBMITTED DATA:", formData);
    alert("Form submitted. Check console.");
  };

  return (
    <div className="mt-10 bg-white p-6 rounded-xl shadow-lg max-w-md">
      <h2 className="text-xl font-semibold mb-4">
        Registration Form
      </h2>

      {step === 1 && (
        <>
          <input
            className="w-full mb-3 p-2 border rounded"
            placeholder="Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />

          <input
            className="w-full mb-4 p-2 border rounded"
            placeholder="Email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <button
            type="button"
            onClick={() => setStep(2)}
            className="bg-indigo-600 text-white px-4 py-2 rounded"
          >
            Next
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <input
            className="w-full mb-3 p-2 border rounded"
            placeholder="Experience (years)"
            value={formData.experience}
            onChange={(e) =>
              setFormData({ ...formData, experience: e.target.value })
            }
          />

          <input
            className="w-full mb-4 p-2 border rounded"
            placeholder="Skills"
            value={formData.skills}
            onChange={(e) =>
              setFormData({ ...formData, skills: e.target.value })
            }
          />

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="border px-4 py-2 rounded"
            >
              Back
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Submit
            </button>
          </div>
        </>
      )}
    </div>
  );
}
