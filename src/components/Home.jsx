import { useSearchParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { Copy, PlusCircle } from "lucide-react";
import toast from "react-hot-toast";
import { addToPastes, updatePastes } from "../redux/pasteSlice";

const Home = () => {
  const dispatch = useDispatch();

  // URL params
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");

  // Redux data
  const pastes = useSelector((state) => state.paste.pastes);

  // Form state
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");

  // Prefill form for edit
  useEffect(() => {
    if (pasteId) {
      const existingPaste = pastes.find((p) => p._id === pasteId);
      if (existingPaste) {
        setTitle(existingPaste.title);
        setValue(existingPaste.content);
      }
    }
  }, [pasteId, pastes]);

  const createPaste = () => {
    if (!title || !value) {
      toast.error("Title and content are required");
      return;
    }

    const paste = {
      _id:
        pasteId ||
        Date.now().toString(36) +
          Math.random().toString(36).substring(2),
      title,
      content: value,
      createdAt: new Date().toISOString(),
    };

    if (pasteId) {
      dispatch(updatePastes(paste));
      toast.success("Paste updated");
    } else {
      dispatch(addToPastes(paste));
      toast.success("Paste created");
    }

    resetPaste();
  };

  const resetPaste = () => {
    setTitle("");
    setValue("");
    setSearchParams({});
  };

  return (
    <div className="w-full h-full py-10 max-w-[1200px] mx-auto px-5 lg:px-0">
      <div className="flex flex-col gap-y-5 items-start">
        {/* Title + Buttons */}
        <div className="w-full flex gap-x-4 items-center">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`${
              pasteId ? "w-[80%]" : "w-[85%]"
            } text-black border rounded-md p-2`}
          />

          <button
            className="text-white bg-blue-700 hover:bg-blue-800 rounded-lg px-5 py-2.5"
            onClick={createPaste}
          >
            {pasteId ? "Update Paste" : "Create My Paste"}
          </button>

          {pasteId && (
            <button
              className="text-white bg-gray-600 hover:bg-gray-700 rounded-lg px-4 py-2.5"
              onClick={resetPaste}
            >
              <PlusCircle size={20} />
            </button>
          )}
        </div>

        {/* Editor */}
        <div className="w-full flex flex-col border rounded">
          <div className="flex justify-between items-center px-4 py-2 border-b">
            <div className="flex gap-2">
              <span className="w-3 h-3 bg-red-500 rounded-full" />
              <span className="w-3 h-3 bg-yellow-400 rounded-full" />
              <span className="w-3 h-3 bg-green-500 rounded-full" />
            </div>

            <button
              onClick={() => {
                navigator.clipboard.writeText(value);
                toast.success("Copied to Clipboard");
              }}
            >
              <Copy size={20} />
            </button>
          </div>

          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Write Your Content Here..."
            rows={20}
            className="w-full p-3 outline-none"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
