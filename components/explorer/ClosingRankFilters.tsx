"use client";

interface ClosingRankFiltersProps {
  search?: string;
  setSearch?: (value: string) => void;
  state?: string;
  setState?: (value: string) => void;
  category?: string;
  setCategory?: (value: string) => void;
  gender?: string;
  setGender?: (value: string) => void;
  collegeType?: string;
  setCollegeType?: (value: string) => void;
}

export default function ClosingRankFilters({
  search = "",
  setSearch = () => {},
  state = "",
  setState = () => {},
  category = "",
  setCategory = () => {},
  gender = "",
  setGender = () => {},
  collegeType = "",
  setCollegeType = () => {},
}: ClosingRankFiltersProps) {
  return (
    <section className="pb-16 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div
          className="
          bg-[#F8FBFF]
          border
          border-slate-200
          rounded-[36px]
          p-8
        "
        >

          <div className="grid lg:grid-cols-5 gap-4">

            {/* Search */}

            <input
              type="text"
              placeholder="Search College..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="
              h-14
              rounded-2xl
              border
              px-4
              bg-white
            "
            />

            {/* State */}

            <select
              value={state}
              onChange={(e) =>
                setState(e.target.value)
              }
              className="
              h-14
              rounded-2xl
              border
              px-4
              bg-white
            "
            >
              <option value="">
                State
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
            </select>

            {/* Category */}

            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
              className="
              h-14
              rounded-2xl
              border
              px-4
              bg-white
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

            {/* Gender */}

            <select
              value={gender}
              onChange={(e) =>
                setGender(e.target.value)
              }
              className="
              h-14
              rounded-2xl
              border
              px-4
              bg-white
            "
            >
              <option value="">
                Category
              </option>

              <option value="General">
                General
              </option>

              <option value="Women">
                Women
              </option>
            </select>

            {/* College Type */}

            <select
              value={collegeType}
              onChange={(e) =>
                setCollegeType(
                  e.target.value
                )
              }
              className="
              h-14
              rounded-2xl
              border
              px-4
              bg-white
            "
            >
              <option value="">
                College Type
              </option>

              <option value="Government">
                Government
              </option>

              <option value="Private">
                Private
              </option>
            </select>

          </div>

        </div>

      </div>

    </section>
  );
}