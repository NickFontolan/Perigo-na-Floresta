const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.Platform,
		C3.Behaviors.solid,
		C3.Behaviors.Sin,
		C3.Plugins.Text,
		C3.Behaviors.Anchor,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.Text.Acts.SetVisible,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.System.Acts.ResetGlobals,
		C3.Plugins.System.Acts.RestartLayout,
		C3.Plugins.System.Cnds.CompareVar
	];
};
self.C3_JsPropNameTable = [
	{Plataforma: 0},
	{jogador: 0},
	{Sólido: 0},
	{Senóide: 0},
	{inimigo: 0},
	{item: 0},
	{plataforma_movel: 0},
	{plataforma_fixa: 0},
	{plataforma_fixa2: 0},
	{limbo: 0},
	{Âncora: 0},
	{vitoria: 0},
	{derrota: 0},
	{pontos: 0},
	{pontos_: 0},
	{contagempontos: 0}
];

self.InstanceType = {
	jogador: class extends self.ISpriteInstance {},
	inimigo: class extends self.ISpriteInstance {},
	item: class extends self.ISpriteInstance {},
	plataforma_movel: class extends self.ISpriteInstance {},
	plataforma_fixa: class extends self.ISpriteInstance {},
	plataforma_fixa2: class extends self.ISpriteInstance {},
	limbo: class extends self.ISpriteInstance {},
	vitoria: class extends self.ITextInstance {},
	derrota: class extends self.ITextInstance {},
	pontos: class extends self.ISpriteInstance {},
	pontos_: class extends self.ITextInstance {}
}