export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">Atelier Verte inc.</h3>
            <p className="text-primary-foreground/80 mb-4">
              Creating sustainable architectural solutions that harmonize with nature and inspire communities.
            </p>
          </div>

          {/* Location */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Location</h4>
            <div className="text-primary-foreground/80 space-y-2">
              <p>123 Green Architecture Ave.</p>
              <p>Vancouver, BC V6B 1A1</p>
              <p>Office: (604) 555-0123</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <div className="text-primary-foreground/80 space-y-2">
              <p>hello@atelierverte.ca</p>
              <p>Principal: (604) 555-0124</p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60">
          <p>&copy; 2024 Atelier Verte inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
