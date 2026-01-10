import { useNavigate } from "react-router-dom";
import { Calendar, Copy, Eye, PencilLine, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { removeFromPastes } from "../redux/pasteSlice";
import { FormatDate } from "../utlis/formatDate";

const Paste = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");

  const handleDelete = (id) => {
    dispatch(removeFromPastes(id));
    toast.success("Paste deleted");
  };

  const filteredPastes = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full h-full py-10 max-w-[1200px] mx-auto px-5 lg:px-0">
      <div className="flex flex-col gap-y-3">
        {/* Search */}
        <div className="w-full flex gap-3 px-4 py-2 border rounded mt-6">
          <input
            type="search"
            placeholder="Search paste here..."
            className="w-full bg-transparent outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* All Pastes */}
        <div className="flex flex-col border py-4 rounded">
          <h2 className="px-4 text-4xl font-bold border-b pb-4">
            All Pastes
          </h2>

          <div className="w-full px-4 pt-4 flex flex-col gap-y-5">
            {filteredPastes.length > 0 ? (
              filteredPastes.map((paste) => (
                <div
                  key={paste._id}
                  className="border w-full flex flex-col sm:flex-row justify-between p-4 rounded gap-y-6"
                >
                  {/* Content */}
                  <div className="w-[50%] flex flex-col gap-3">
                    <p className="text-4xl font-semibold">{paste.title}</p>
                    <p className="text-sm line-clamp-3 text-gray-500">
                      {paste.content}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-y-4 sm:items-end">
                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate(`/?pasteId=${paste._id}`)}
                        className="p-2 border rounded hover:border-blue-500"
                      >
                        <PencilLine size={20} />
                      </button>

                      <button
                        onClick={() => handleDelete(paste._id)}
                        className="p-2 border rounded hover:border-pink-500"
                      >
                        <Trash2 size={20} />
                      </button>

                      <button
                        onClick={() => navigate(`/pastes/${paste._id}`)}
                        className="p-2 border rounded hover:border-orange-500"
                      >
                        <Eye size={20} />
                      </button>

                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(paste.content);
                          toast.success("Copied to Clipboard");
                        }}
                        className="p-2 border rounded hover:border-green-500"
                      >
                        <Copy size={20} />
                      </button>
                    </div>

                    <div className="flex gap-2 items-center text-sm">
                      <Calendar size={18} />
                      {FormatDate(paste.createdAt)}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-2xl text-center">No Data Found</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Paste;
