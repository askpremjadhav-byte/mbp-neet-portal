"use client";

interface StudentProfileProps {
  rank: string;
  setRank: (value: string) => void;

  category: string;
  setCategory: (value: string) => void;

  gender: string;
  setGender: (value: string) => void;

  state: string;
  setState: (value: string) => void;

  budget: string;
  setBudget: (value: string) => void;
}

export default function StudentProfile({
  rank,
  setRank,
  category,
  setCategory,
  gender,
  setGender,
  state,
  setState,
  budget,
  setBudget,
}: StudentProfileProps) {
  return (
    <div
      className="
      mt-14
      bg-white
      rounded-[32px]
      border
      border-slate-200
      p-8
      shadow-sm
    "
    >
      <h3
        className="
        text-2xl
        font-black
        text-[#00325D]
      "
      >
        Student Profile
      </h3>

      <p className="mt-2 text-slate-500">
        AI will use this profile for
        counselling recommendations.
      </p>

      <div
        className="
        grid
        md:grid-cols-2
        lg:grid-cols-5
        gap-4
        mt-8
      "
      >
        <input
          value={rank}
          onChange={(e) =>
            setRank(e.target.value)
          }
          placeholder="AIR Rank"
          className="
          h-14
          rounded-2xl
          border
          border-slate-200
          px-4
        "
        />

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          className="
          h-14
          rounded-2xl
          border
          border-slate-200
          px-4
        "
        >
          <option value="">
            Category
          </option>

          <option value="OPEN">
            OPEN
          </option>

          <option value="OBC">
            OBC
          </option>

          <option value="SC">
            SC
          </option>

          <option value="ST">
            ST
          </option>

          <option value="EWS">
            EWS
          </option>
        </select>

        <select
          value={gender}
          onChange={(e) =>
            setGender(e.target.value)
          }
          className="
          h-14
          rounded-2xl
          border
          border-slate-200
          px-4
        "
        >
          <option value="">
            Gender
          </option>

          <option value="General">
            General
          </option>

          <option value="Women">
            Women
          </option>
        </select>

       <select
  value={state}
  onChange={(e) =>
    setState(e.target.value)
  }
  className="
  h-14
  rounded-2xl
  border
  border-slate-200
  px-4
  bg-white
"
>
  <option value="">
    Select State
  </option>

  <option value="Maharashtra">
    Maharashtra
  </option>

  <option value="Karnataka">
    Karnataka
  </option>

  <option value="Tamil Nadu">
    Tamil Nadu
  </option>

  <option value="Delhi">
    Delhi
  </option>

  <option value="Gujarat">
    Gujarat
  </option>

  <option value="Rajasthan">
    Rajasthan
  </option>

  <option value="Uttar Pradesh">
    Uttar Pradesh
  </option>

  <option value="Madhya Pradesh">
    Madhya Pradesh
  </option>

  <option value="West Bengal">
    West Bengal
  </option>

  <option value="Kerala">
    Kerala
  </option>

  <option value="Punjab">
    Punjab
  </option>

  <option value="Haryana">
    Haryana
  </option>

  <option value="Bihar">
    Bihar
  </option>

  <option value="Odisha">
    Odisha
  </option>

  <option value="Telangana">
    Telangana
  </option>

  <option value="Andhra Pradesh">
    Andhra Pradesh
  </option>

  <option value="Chhattisgarh">
    Chhattisgarh
  </option>

  <option value="Jharkhand">
    Jharkhand
  </option>

  <option value="Assam">
    Assam
  </option>

  <option value="Goa">
    Goa
  </option>
</select>

        <select
          value={budget}
          onChange={(e) =>
            setBudget(e.target.value)
          }
          className="
          h-14
          rounded-2xl
          border
          border-slate-200
          px-4
        "
        >
          <option value="">
            Budget
          </option>

          <option value="<5L">
            Under ₹5L
          </option>

          <option value="5-10L">
            ₹5L - ₹10L
          </option>

          <option value="10-25L">
            ₹10L - ₹25L
          </option>

          <option value="25L+">
            ₹25L+
          </option>
        </select>
      </div>
    </div>
  );
}