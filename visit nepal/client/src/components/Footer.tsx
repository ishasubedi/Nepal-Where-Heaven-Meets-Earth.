export default function Footer() {
  return (
    <footer className="bg-himalaya-950 border-t border-snow-50/10 px-8 md:px-16 py-12">
      <div className="flex flex-col md:flex-row justify-between gap-8">
        <div>
          <p className="font-display text-lg">Hidden Nepal</p>
          <p className="text-stone-400 text-sm mt-2 max-w-xs">
            Discover beyond the Himalayas — built with respect for the land and
            the communities who call it home.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-sm">
          <div>
            <p className="text-golden-500 font-data text-xs uppercase mb-3">Explore</p>
            <ul className="space-y-2 text-stone-400">
              <li>Destinations</li>
              <li>Hidden gems</li>
              <li>Adventure</li>
            </ul>
          </div>
          <div>
            <p className="text-golden-500 font-data text-xs uppercase mb-3">Plan</p>
            <ul className="space-y-2 text-stone-400">
              <li>Trip planner</li>
              <li>Guides</li>
              <li>Homestays</li>
            </ul>
          </div>
          <div>
            <p className="text-golden-500 font-data text-xs uppercase mb-3">About</p>
            <ul className="space-y-2 text-stone-400">
              <li>Our story</li>
              <li>Sustainable tourism</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
      </div>
      <p className="text-stone-400 text-xs mt-12">© {new Date().getFullYear()} Hidden Nepal.</p>
    </footer>
  )
}
