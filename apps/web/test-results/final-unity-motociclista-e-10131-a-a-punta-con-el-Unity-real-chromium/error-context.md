# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: final-unity.spec.ts >> motociclista: el caso 7 de la demo, de punta a punta con el Unity real
- Location: e2e\final-unity.spec.ts:288:7

# Error details

```
Test timeout of 900000ms exceeded.
```

```
Error: page.waitForTimeout: Target page, context or browser has been closed
```

# Test source

```ts
  281 |  * a Temascaltepec) y 7 (moto contra auto en el centro de Toluca, con la velocidad medida por cámara) de
  282 |  * `docs/ronda-final/casos-para-presentar.txt`, con el build a288a754 (#424: el motociclista sale de su
  283 |  * moto en un arco, cae, rueda y se desliza hasta donde quedó). La lectura va grabada
  284 |  * (`data/cesvi/grabaciones/presentar/`): no gasta API. El lugar, como lo encuentra Croquis; los
  285 |  * reposos, como los dice la narración si La escena los ofrece.
  286 |  */
  287 | for (const n of [5, 7])
  288 |   test(`motociclista: el caso ${n} de la demo, de punta a punta con el Unity real`, async ({
  289 |     page,
  290 |   }) => {
  291 |     test.setTimeout(900_000);
  292 |     const grabada = JSON.parse(
  293 |       readFileSync(resolve(RAIZ, `data/cesvi/grabaciones/presentar/caso${n}.json`), "utf8"),
  294 |     ) as { narracion: string; salida: unknown };
  295 |     await page.route("**/api/cesvi/escena", (r) =>
  296 |       r.fulfill({
  297 |         contentType: "application/json",
  298 |         body: JSON.stringify({ metodo: "claude", salida: grabada.salida }),
  299 |       }),
  300 |     );
  301 |     const fila: Record<string, unknown> = { prueba: `motociclista-caso${n}` };
  302 |     await page.goto("/cesvi");
  303 |     await page.getByTestId("ir-caso-nuevo").click();
  304 |     await irAPaso(page, 2);
  305 |     await page.getByTestId("narracion").fill(grabada.narracion);
  306 |     await page.getByTestId("leer-narracion").click();
  307 |     await expect(page.getByTestId("escena")).toBeVisible({ timeout: 60_000 });
  308 |     await irAPaso(page, 3);
  309 |     // La escena, como un perito que confirma el lugar y el choque que propone Croquis, acepta las
  310 |     // flechas propuestas y los reposos que dice la narración: en la lista o con las preguntas guiadas
  311 |     // (René, 2026-11-29: la escena abre con una o con otras según llegan el lugar y las calles).
  312 |     const lista = page.getByTestId("lista-escena");
  313 |     const pasos: string[] = [];
  314 |     for (let k = 0; k < 60; k++) {
  315 |       if (
  316 |         await page
  317 |           .getByTestId("avance-ver-reconstruccion")
  318 |           .isEnabled()
  319 |           .catch(() => false)
  320 |       )
  321 |         break;
  322 |       if (
  323 |         await page
  324 |           .getByTestId("lista-ver-reconstruccion")
  325 |           .isEnabled()
  326 |           .catch(() => false)
  327 |       )
  328 |         break;
  329 |       const guia = page.getByTestId("cerrar-guia");
  330 |       if (await guia.isVisible().catch(() => false)) await guia.click();
  331 |       const si = page.getByTestId("lugar-si");
  332 |       if (await si.isVisible().catch(() => false)) {
  333 |         fila.lugar = (await page.getByTestId("lugar-encontrado").innerText()).replace(/\s+/g, " ");
  334 |         pasos.push("lugar-si");
  335 |         await si.click();
  336 |         continue;
  337 |       }
  338 |       const acepta = page.getByTestId("aceptar-choque");
  339 |       if (await acepta.isVisible().catch(() => false)) {
  340 |         pasos.push("aceptar-choque");
  341 |         await acepta.click();
  342 |         continue;
  343 |       }
  344 |       if (await lista.isVisible().catch(() => false)) {
  345 |         const confirmar = page.locator('[data-testid^="confirmar-"]').first();
  346 |         if (await confirmar.isVisible().catch(() => false)) {
  347 |           pasos.push(String(await confirmar.getAttribute("data-testid")));
  348 |           await confirmar.click();
  349 |           continue;
  350 |         }
  351 |         const marcar = page.locator('[data-testid^="marcar-"]').first();
  352 |         if (await marcar.isVisible().catch(() => false)) {
  353 |           pasos.push(String(await marcar.getAttribute("data-testid")));
  354 |           await marcar.click();
  355 |           continue;
  356 |         }
  357 |       }
  358 |       const flecha = page.locator('[data-testid^="opcion-flecha-"][data-propuesta="si"]').first();
  359 |       if (await flecha.isVisible().catch(() => false)) {
  360 |         pasos.push(`flecha: ${(await flecha.innerText()).replace(/\s+/g, " ").slice(0, 60)}`);
  361 |         await flecha.click();
  362 |         continue;
  363 |       }
  364 |       const narrada = page.getByTestId("final-narracion");
  365 |       if (await narrada.isVisible().catch(() => false)) {
  366 |         pasos.push("reposo narrado");
  367 |         await narrada.click();
  368 |         await page.getByTestId("listo-final").click();
  369 |         continue;
  370 |       }
  371 |       let hecho = false;
  372 |       for (const b of ["golpe-nose", "otros-no", "paso-listo", "terreno-liso"]) {
  373 |         const x = page.getByTestId(b);
  374 |         if (await x.isVisible().catch(() => false)) {
  375 |           pasos.push(b);
  376 |           await x.click();
  377 |           hecho = true;
  378 |           break;
  379 |         }
  380 |       }
> 381 |       if (!hecho) await page.waitForTimeout(1500);
      |                              ^ Error: page.waitForTimeout: Target page, context or browser has been closed
  382 |     }
  383 |     fila.pasos = pasos;
  384 |     // Los dos reposos los dice la narración: La escena tiene que haberlos ofrecido.
  385 |     expect(
  386 |       pasos.filter((x) => x === "reposo narrado"),
  387 |       pasos.join(" · "),
  388 |     ).toHaveLength(2);
  389 |     await foto(page, `motociclista-caso${n}-escena`);
  390 |     await irAPaso(page, 4);
  391 |     const rec = page.getByTestId("reconstruir");
  392 |     if (await rec.isVisible().catch(() => false)) await rec.click();
  393 |     const cifra = page.getByTestId("cifra-reconstruccion");
  394 |     await expect(cifra).toBeVisible({ timeout: 240_000 });
  395 |     fila.cifra = (await sinNoCuadra(page)).slice(0, 600);
  396 |     await foto(page, `motociclista-caso${n}-reconstruccion`);
  397 |     if (process.env.CROQUIS_SIN_3D === "1") {
  398 |       filas.push(fila);
  399 |       return;
  400 |     }
  401 |     fila.gpu = await en3d(page);
  402 |     // El motociclista: en el Resultado, ligado a su moto, montado y proyectado; en la escena que recibe
  403 |     // Unity, con su posición final narrada (12 m en el caso 5, 6 m en el 7).
  404 |     const caso = await casoEnUnity(page);
  405 |     expect(caso, "Unity debe recibir el caso").not.toBeNull();
  406 |     const moto = caso!.resultado.vehiculos?.find((v) =>
  407 |       (caso!.resultado.personas ?? []).some((p) => p.vehiculo_id === v.id),
  408 |     );
  409 |     const piloto = (caso!.resultado.personas ?? []).find((p) => p.rol === "motociclista");
  410 |     expect(piloto, "el motociclista debe estar en el Resultado").toBeDefined();
  411 |     expect(piloto!.vehiculo_id, "ligado a su moto").toBe(moto?.id);
  412 |     expect((piloto!.fases ?? []).map((f) => f.fase)).toEqual(
  413 |       expect.arrayContaining(["montado", "vuelo"]),
  414 |     );
  415 |     const enEscena = (caso!.escena.personas ?? []).find((p) => p.id === piloto!.id);
  416 |     expect(enEscena?.posicion_final, "con su posición final narrada").toBeDefined();
  417 |     fila.motociclista = { id: piloto!.id, fases: (piloto!.fases ?? []).map((f) => f.fase) };
  418 |     await page.getByRole("button", { name: "Ir al impacto" }).click();
  419 |     await page.waitForTimeout(2500);
  420 |     await foto(page, `motociclista-caso${n}-3d-impacto`);
  421 |     await page.getByTestId("repetir-unity").click();
  422 |     await page.waitForTimeout(9000);
  423 |     await foto(page, `motociclista-caso${n}-3d-despues`);
  424 |     filas.push(fila);
  425 |   });
  426 | 
```