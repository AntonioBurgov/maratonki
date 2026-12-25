import Vision
import CoreImage
import Foundation
for f in CommandLine.arguments.dropFirst(){let u=URL(fileURLWithPath:f);let r=VNGenerateForegroundInstanceMaskRequest(),h=VNImageRequestHandler(url:u);try h.perform([r]);let o=r.results!.first!
 let b=try o.generateScaledMaskForImage(forInstances:o.allInstances,from:h);let i=CIImage(cvPixelBuffer:b);try CIContext().writePNGRepresentation(of:i,to:URL(fileURLWithPath:f.replacingOccurrences(of:".png",with:"-m.png")),format:.L8,colorSpace:CGColorSpace(name:CGColorSpace.linearGray)!);print(f,i.extent)}
