///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////
//	ImageMetadata — reads embedded metadata from an image preview
///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////

/** Reads the embedded metadata of an image already loaded by the File view pane. */
export class ImageMetadata {
	/**
	 * @param encoded The base64 image bytes returned by the image preview.
	 * @returns Named groups of metadata fields with displayable values.
	 */
	static async read(encoded: string) {
		const bytes = Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
		const ExifReader = await import('exifreader');
		const tags = await ExifReader.load(bytes, {
			expanded: true,
			async: true,
		});
		const groups = {
			exif: tags.exif,
			xmp: tags.xmp,
			iptc: tags.iptc,
			icc: tags.icc,
			pngText: tags.pngText,
		};
		return Object.entries(groups).flatMap(([group, entries]) => {
			const fields = Object.entries(entries ?? {}).flatMap(([name, tag]) => {
				if (typeof tag?.description !== 'string' || tag.description.trim() === '') {
					return [];
				}
				return [{
					name,
					value: tag.description,
				}];
			});
			return fields.length === 0 ? [] : [{
				group,
				fields,
			}];
		});
	}
}
