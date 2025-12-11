import './App.css';
import jsonData from './data/data.json';

interface TrickData {
  id: string;
  trick: string;
  cue: string;
  dateStarted: string;
  sessions: number;
  successes: number;
  goal: number;
  difficulty: string;
  lastUpdated: string;
  notes: string;
}

interface PuppyProfile {
  name: string;
  dateOfBirth: string;
  breed: string;
  tricks: TrickData[];
}

function App() {
  const profile: PuppyProfile = jsonData as PuppyProfile;
  const { tricks } = profile;

  const calculatePercentage = (successes: number, goal: number) => {
    return Math.min(100, Math.max(0, (successes / goal) * 100));
  };

  const calculateAge = (dob: string) => {
    const birthDate = new Date(dob);
    const now = new Date();
    let months = (now.getFullYear() - birthDate.getFullYear()) * 12;
    months -= birthDate.getMonth();
    months += now.getMonth();
    return months <= 0 ? 0 : months;
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-lg bg-white shadow-md">
        <div className="border-b border-gray-200 bg-indigo-600 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">{profile.name}</h1>
              <p className="mt-1 text-indigo-100">
                {profile.breed} • {calculateAge(profile.dateOfBirth)} months old
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm opacity-75">Total Tricks</div>
              <div className="text-2xl font-bold">{tricks.length}</div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          {tricks.length > 0 ? (
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border-b border-gray-200 px-6 py-3 text-xs font-medium tracking-wider text-gray-500 uppercase">
                    Trick & Cue
                  </th>
                  <th className="border-b border-gray-200 px-6 py-3 text-xs font-medium tracking-wider text-gray-500 uppercase">
                    Difficulty
                  </th>
                  <th className="border-b border-gray-200 px-6 py-3 text-xs font-medium tracking-wider text-gray-500 uppercase">
                    Progress
                  </th>
                  <th className="border-b border-gray-200 px-6 py-3 text-xs font-medium tracking-wider text-gray-500 uppercase">
                    Stats
                  </th>
                  <th className="border-b border-gray-200 px-6 py-3 text-xs font-medium tracking-wider text-gray-500 uppercase">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {tricks.map((row) => {
                  const percentage = calculatePercentage(
                    row.successes,
                    row.goal
                  );
                  return (
                    <tr key={row.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-900">
                        <div className="font-bold">{row.trick}</div>
                        <div className="text-xs text-gray-500 italic">
                          "{row.cue}"
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-500">
                        <span
                          className={`inline-flex rounded-full px-2 text-xs leading-5 font-semibold ${
                            row.difficulty === 'Easy'
                              ? 'bg-green-100 text-green-800'
                              : row.difficulty === 'Medium'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {row.difficulty}
                        </span>
                      </td>
                      <td className="w-48 px-6 py-4 text-sm whitespace-nowrap text-gray-500">
                        <div className="flex items-center">
                          <span className="mr-2 w-8 text-right text-xs">
                            {Math.round(percentage)}%
                          </span>
                          <div className="h-2.5 flex-grow overflow-hidden rounded-full bg-gray-200">
                            <div
                              style={{ width: `${percentage}%` }}
                              className={`h-full transition-all duration-500 ease-out ${percentage >= 100 ? 'bg-green-500' : 'bg-blue-500'}`}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-500">
                        <div className="text-xs">
                          <span className="font-medium">{row.successes}</span> /{' '}
                          {row.goal} successes
                        </div>
                        <div className="text-xs text-gray-400">
                          {row.sessions} sessions
                        </div>
                      </td>
                      <td
                        className="max-w-xs truncate px-6 py-4 text-sm text-gray-500"
                        title={row.notes}
                      >
                        {row.notes}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <div className="p-6 text-center text-gray-500">Loading data...</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
