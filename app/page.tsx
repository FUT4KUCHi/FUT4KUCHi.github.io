import Image from "next/image"
import { AtSign, Bird, Mail, ExternalLink } from "lucide-react"

export default function Page() {
  return (
    <div className="min-h-screen bg-black text-gray-100 relative">
      <div
        className="fixed inset-0 opacity-30 pointer-events-none z-0"
        style={{
          backgroundImage: "url('/2k_grain.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "512px 512px",
        }}
      />

      {/* Main content with higher z-index */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 py-16">
        {/* Profile Section */}
        <div className="text-center mb-16 backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl">
          <div className="w-32 h-32 mx-auto mb-8 relative">
            <Image
              src="/profile-avatar.png"
              alt="Profile Avatar"
              width={128}
              height={128}
              className="rounded-lg border-2 border-white/20 shadow-2xl backdrop-blur-sm"
              style={{ imageRendering: "pixelated" }}
            />
          </div>
          <h1 className="text-4xl font-bold mb-4">Technical Artist</h1>
          <p className="text-xl text-gray-300 mb-8">
            I develop interactive experiences using <strong>open-source</strong> tools like Blender, Godot, and Krita.
          </p>
        </div>

        {/* Social Media Grid */}
        <div className="grid grid-cols-3 gap-4 mb-16">
          <a
            href="https://mastodon.social/@futakuchi"
            target="_blank"
            rel="noopener noreferrer"
            className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            <AtSign className="w-8 h-8 mx-auto mb-2" />
            <span className="text-sm">Mastodon</span>
          </a>
          <a
            href="https://fut4kuchi.bsky.social"
            target="_blank"
            rel="noopener noreferrer"
            className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            <Bird className="w-8 h-8 mx-auto mb-2" />
            <span className="text-sm">Bluesky</span>
          </a>
          <a
            href="mailto:edddy.management@protonmail.com"
            className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            <Mail className="w-8 h-8 mx-auto mb-2" />
            <span className="text-sm">Email</span>
          </a>
        </div>

        {/* Project Announcements */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8">Project Demos</h2>
          <p className="text-gray-400 mb-8">These are GitHub repositories that you can explore and try out yourself.</p>

          <div className="space-y-8">
            <a
              href="https://github.com/FUT4KUCHi/paradoxs-finest-build039"
              target="_blank"
              rel="noopener noreferrer"
              className="block backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group shadow-lg hover:shadow-2xl hover:scale-[1.02]"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Paradox's Finest</h3>
                <ExternalLink className="w-5 h-5 group-hover:text-blue-400 transition-colors" />
              </div>
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/godot00-e9U29fhRHdMZX5CJS3D4fjHsU7LJWq.png"
                alt="Paradox's Finest - Cooking game with murder mystery elements"
                width={600}
                height={400}
                className="w-full rounded-xl mb-4 border border-white/10"
              />
              <p className="text-gray-300">
                A cooking game with murder mystery elements set in a small town. Built in Godot, this project combines
                culinary gameplay mechanics with narrative-driven mystery solving in an atmospheric small-town setting.
              </p>
            </a>

            <a
              href="https://github.com/FUT4KUCHi/palettes-for-post-processing"
              target="_blank"
              rel="noopener noreferrer"
              className="block backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group shadow-lg hover:shadow-2xl hover:scale-[1.02]"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Palettes: Post-Processing</h3>
                <ExternalLink className="w-5 h-5 group-hover:text-blue-400 transition-colors" />
              </div>
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/palettes_postproc-PrIweMuLCL4qVEYfpIMDrx7AuG4dhT.png"
                alt="Palettes Post-Processing - Color clamping and pixelization tool"
                width={600}
                height={400}
                className="w-full rounded-xl mb-4 border border-white/10"
              />
              <p className="text-gray-300">
                A Godot post-processing tool that clamps colors to specific palettes, adds pixelization effects, and
                provides toggleable cloud rendering. Simple but effective visual enhancement system for retro-style
                games.
              </p>
            </a>
          </div>
        </div>

        {/* Shader Development */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8">Shader Development</h2>
          <div className="max-w-2xl mx-auto">
            <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02]">
              <h3 className="text-lg font-medium mb-3">Custom Shader Programming</h3>
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/godot01-C5PiVFAjPNAefW7G4uKJ89FM5ujBsL.png"
                alt="Custom Shader Development"
                width={600}
                height={400}
                className="w-full rounded-xl mb-3 border border-white/10"
              />
              <p className="text-gray-400 text-sm">
                Advanced shader development in Godot featuring custom lighting models, procedural effects, and
                performance optimization techniques.
              </p>
            </div>
          </div>
        </div>

        {/* Tools Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8">Tools</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
              <div className="w-20 h-20 mx-auto mb-4 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl flex items-center justify-center">
                <Image src="/icons/blender-icon.png" alt="Blender" width={48} height={48} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Blender</h3>
              <p className="text-gray-400 text-sm">3D modeling, animation, and rendering</p>
            </div>
            <div className="text-center backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
              <div className="w-20 h-20 mx-auto mb-4 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl flex items-center justify-center">
                <Image src="/icons/godot-icon-updated.png" alt="Godot" width={48} height={48} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Godot</h3>
              <p className="text-gray-400 text-sm">Game development and interactive experiences</p>
            </div>
            <div className="text-center backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
              <div className="w-20 h-20 mx-auto mb-4 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl flex items-center justify-center">
                <Image src="/icons/krita-icon-updated.png" alt="Krita" width={48} height={48} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Krita</h3>
              <p className="text-gray-400 text-sm">Digital painting and concept art</p>
            </div>
          </div>
        </div>

        {/* Work Showcase */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-8">Work Showcase</h2>

          {/* Personal Projects */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold mb-6">Personal Projects</h3>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02]">
                <h4 className="text-lg font-medium mb-3">Paradox's Finest</h4>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/godot00-e9U29fhRHdMZX5CJS3D4fjHsU7LJWq.png"
                  alt="Game Level Design"
                  width={600}
                  height={400}
                  className="w-full rounded-xl mb-3 border border-white/10"
                />
                <p className="text-gray-400 text-sm">
                  Isometric level design showcasing environmental storytelling and gameplay flow in a small-town
                  setting.
                </p>
              </div>
              <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02]">
                <h4 className="text-lg font-medium mb-3">Palettes: Post-Processing</h4>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/palettes_postproc-PrIweMuLCL4qVEYfpIMDrx7AuG4dhT.png"
                  alt="Post-Processing Effects"
                  width={600}
                  height={400}
                  className="w-full rounded-xl mb-3 border border-white/10"
                />
                <p className="text-gray-400 text-sm">
                  Real-time color palette manipulation and atmospheric effects system with customizable visual
                  parameters.
                </p>
              </div>
            </div>
          </div>

          {/* Blender */}
          <div className="mb-12">
            <h3 className="text-xl font-semibold mb-6">Blender</h3>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02]">
                <h4 className="text-lg font-medium mb-3">Medieval House</h4>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/blender00-X7DlLFWyGuKOFVsjFc9jPb7IPSYtBo.png"
                  alt="Medieval House 3D Model"
                  width={600}
                  height={400}
                  className="w-full rounded-xl mb-3 border border-white/10"
                />
                <p className="text-gray-400 text-sm">
                  Detailed medieval architecture with procedural materials and advanced node-based texturing workflows.
                </p>
              </div>
              <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02]">
                <h4 className="text-lg font-medium mb-3">Japanese House</h4>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/blender01.png-TsEPQkSn5fpvNp7Phc3WmcfIXHQSmJ.jpeg"
                  alt="Japanese House 3D Model"
                  width={600}
                  height={400}
                  className="w-full rounded-xl mb-3 border border-white/10"
                />
                <p className="text-gray-400 text-sm">
                  Traditional Japanese architecture featuring authentic proportions, materials, and atmospheric lighting
                  design.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
