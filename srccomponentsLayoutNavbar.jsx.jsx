// Example of how it should look inside your Navbar component
<AnimatePresence>
  {isOpen && (
    <motion.div className="profile-dropdown">
      <>
        {/* Existing dropdown items go here */}

        <div className="px-3 py-2 bg-arc-dark-600 rounded-lg">
          <p className="text-xs text-gray-500">Native Balance (Gas)</p>
          <p className="text-sm font-semibold text-white flex items-center gap-1">
            {parseFloat(balance).toFixed(2)} <span className="text-arc-accent">USDC</span>
          </p>
        </div>

        {/* Other dropdown items go here */}
      </>
    </motion.div>
  )}
</AnimatePresence>
