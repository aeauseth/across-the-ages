export async function applyRaceToActor(actor, raceDoc) {
  if (!actor || !raceDoc || raceDoc.type !== "race") return;

  // Delete ALL existing race and raceTrait items on the actor (full overwrite, no undo)
  const idsToDelete = actor.items.filter((i) => i.type === "race" || i.type === "raceTrait").map((i) => i.id);

  if (idsToDelete.length) {
    await actor.deleteEmbeddedDocuments("Item", idsToDelete);
  }

  // Embed the new race item
  const raceData = raceDoc.toObject();
  delete raceData._id;
  const [embeddedRace] = await actor.createEmbeddedDocuments("Item", [raceData]);

  // Resolve trait UUIDs and embed copies onto the actor
  const traitUuids = raceDoc.system?.traits ?? [];
  const traitDocs = await Promise.all(traitUuids.map((uuid) => fromUuid(uuid).catch(() => null)));

  const traitCreates = traitDocs
    .filter((doc) => doc && doc.type === "raceTrait")
    .map((doc) => {
      const obj = doc.toObject();
      delete obj._id;
      obj.flags = foundry.utils.mergeObject(obj.flags ?? {}, {
        "across-the-ages": {
          fromRace: true,
          sourceRaceUuid: raceDoc.uuid,
          sourceTraitUuid: doc.uuid,
          embeddedRaceId: embeddedRace?.id ?? null
        }
      });
      return obj;
    });

  if (traitCreates.length) {
    await actor.createEmbeddedDocuments("Item", traitCreates);
  }

  const missingCount = traitUuids.length - traitCreates.length;
  if (missingCount > 0) {
    ui.notifications?.warn(`Applied ${raceDoc.name}, but ${missingCount} linked trait UUID(s) could not be resolved.`);
  }
}
