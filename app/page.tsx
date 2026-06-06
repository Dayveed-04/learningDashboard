import ActivityTile from "@/components/activity";
import CourseTile from "@/components/course";
import HeroTile from "@/components/hero";
import SideBar from "@/components/sideBar";
import { supabase } from "@/lib/supaBase";
import { Course } from "@/types";

async function getCourses(): Promise<Course[]> {
  try {
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) throw new Error(error.message);

    return data || [];
  } catch (error) {
    console.error("Error fetching courses:", error);
    return [];
  }
}

export default async function DashboardPage() {
  const courses = await getCourses();

  return (
    <div className="flex h-screen bg-[#0a0a0a] overflow-hidden">
      {/* Sidebar */}
      <SideBar />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 md:pb-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-4">
          {/* Hero Tile - full width */}
          <HeroTile name="David" streak={12} />

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Course Tiles */}
            <div className="col-span-1 md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {courses.map((course, index) => (
                <CourseTile key={course.id} course={course} index={index} />
              ))}
            </div>

            {/* Activity Tile */}
            <div className="col-span-1">
              <ActivityTile />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
