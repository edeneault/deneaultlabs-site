import type { Certification } from '../content'

export function Credentials({ items }: { items: Certification[] }) {
  return (
    <div className="creds">
      {items.map((c) =>
        c.status === 'earned' ? (
          <a key={c.name} className="badge" href={c.verifyUrl} title="Verify on Credly">
            {c.badgeUrl && <img src={c.badgeUrl} alt={`${c.issuer} ${c.name} badge`} width={44} height={44} />}
            <span>
              <strong>{c.issuer}</strong>
              <br />
              {c.name}
              {c.verifyUrl && (
                <>
                  {' · '}
                  <span className="verify">verify on Credly</span>
                </>
              )}
            </span>
          </a>
        ) : (
          <span key={c.name} className="pill">
            In progress: {c.name}
          </span>
        ),
      )}
    </div>
  )
}
