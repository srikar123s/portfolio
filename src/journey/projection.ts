// Four walls meet at the vanishing point. On each face 1/depth = a*x+b*y+c.

// P' = V + (P-V-truck/depth) / (1-dolly/depth), expressed in CSS pixels.

// Plane order follows the four clipped triangles in film.css.

export function corridor(width: number, height: number, advance: number) {
  const vx = width * 0.62,
    vy = height * 0.5

  const z = advance * 0.125,
    dx = advance * width * 0.036

  const faces = [
    [0, -1 / vy, 1],
    [1 / (width - vx), 0, -vx / (width - vx)],
    [0, 1 / (height - vy), -vy / (height - vy)],
    [-1 / vx, 0, 1],
  ]

  return faces.map(([a, b, c]) => {
    const x = dx + vx * z,
      y = vy * z

    return (
      "matrix3d(" +
      [
        1 - x * a,
        -y * a,
        0,
        -z * a,

        -x * b,
        1 - y * b,
        0,
        -z * b,

        0,
        0,
        1,
        0,

        -x * c,
        -y * c,
        0,
        1 - z * c,
      ].join(",") +
      ")"
    )
  })
}
